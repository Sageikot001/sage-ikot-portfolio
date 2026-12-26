// Copies the old Appwrite projects and experiences into a SQL file for Supabase.
// It only reads from Appwrite. Rows arrive unpublished, so nothing shows on the
// site until you review it and tick "published" in Supabase.
//
//   node --env-file=.env scripts/appwrite-to-supabase.mjs
//
// Uses the VITE_APPWRITE_* values from the old .env. If the collections aren't
// publicly readable, add APPWRITE_API_KEY with read-only database and file scopes.
import { mkdirSync, writeFileSync } from 'node:fs';
import { EXPERIENCE, PROJECT, insert } from './sql.mjs';

const env = process.env;
const need = ['ENDPOINT', 'PROJECT_ID', 'DATABASE_ID', 'COLLECTION_ID', 'EXPERIENCES_COLLECTION_ID', 'BUCKET_ID'];
const missing = need.filter((k) => !env[`VITE_APPWRITE_${k}`]);
if (missing.length) {
  console.error(`Missing in .env: ${missing.map((k) => `VITE_APPWRITE_${k}`).join(', ')}`);
  process.exit(1);
}
const [endpoint, project, database, projectsId, experiencesId, bucket] = need.map((k) => env[`VITE_APPWRITE_${k}`]);
const headers = { 'X-Appwrite-Project': project, ...(env.APPWRITE_API_KEY && { 'X-Appwrite-Key': env.APPWRITE_API_KEY }) };

async function list(collection) {
  const docs = [];
  for (;;) {
    const queries = [{ method: 'limit', values: [100] }, { method: 'offset', values: [docs.length] }]
      .map((q, i) => `queries[${i}]=${encodeURIComponent(JSON.stringify(q))}`)
      .join('&');
    const res = await fetch(`${endpoint}/databases/${database}/collections/${collection}/documents?${queries}`, { headers });
    const body = await res.json();
    if (!res.ok) throw new Error(`Appwrite: ${body.message} (${body.type})`);
    docs.push(...body.documents);
    if (!body.documents.length || docs.length >= body.total) return docs;
  }
}

const used = new Set();
function slugify(name) {
  const base = name.toLowerCase().normalize('NFKD').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'item';
  let slug = base;
  for (let n = 2; used.has(slug); n += 1) slug = `${base}-${n}`;
  used.add(slug);
  return slug;
}

const TYPES = { 'image/png': 'png', 'image/jpeg': 'jpg', 'image/webp': 'webp', 'image/svg+xml': 'svg', 'image/gif': 'gif' };
async function saveImage(image, slug) {
  if (!image) return null;
  const id = image.startsWith('http') ? image.match(/\/files\/([^/?]+)/)?.[1] : image;
  if (!id) return image;
  const res = await fetch(`${endpoint}/storage/buckets/${bucket}/files/${id}/view`, { headers });
  const ext = TYPES[res.headers.get('content-type')?.split(';')[0]];
  if (!res.ok || !ext) {
    console.warn(`No image saved for ${slug} (${res.status})`);
    return null;
  }
  writeFileSync(`public/work/${slug}.${ext}`, Buffer.from(await res.arrayBuffer()));
  return `/work/${slug}.${ext}`;
}

const order = (a, b) => (a.position ?? 0) - (b.position ?? 0);
const oldProjects = (await list(projectsId)).sort(order);
const oldExperiences = (await list(experiencesId)).sort(order);
mkdirSync('public/work', { recursive: true });
writeFileSync('supabase/appwrite-backup.local', JSON.stringify({ oldProjects, oldExperiences }, null, 2));

const projects = [];
for (const [i, d] of oldProjects.entries()) {
  const slug = slugify(d.name);
  projects.push({
    slug,
    name: d.name,
    tier: 'earlier',
    summary: d.description ?? '',
    stack: (d.tags ?? []).map((t) => t.name ?? t),
    image: await saveImage(d.image, slug),
    links: [['Live site', d.live_demo_link], ['Code', d.source_code_link]].filter(([, url]) => url).map(([label, url]) => ({ label, url })),
    position: 500 + i * 10,
    published: false,
  });
}
used.clear();
const experience = oldExperiences.map((d, i) => ({
  slug: slugify(d.companyName),
  company: d.companyName,
  title: d.title,
  dates: d.date,
  points: d.points ?? [],
  icon_bg: d.iconBg,
  position: 500 + i * 10,
  published: false,
}));

writeFileSync('supabase/from-appwrite.sql', `${insert('projects', PROJECT, projects)}\n${insert('experience', EXPERIENCE, experience)}`);
console.log(`Wrote supabase/from-appwrite.sql: ${projects.length} projects, ${experience.length} roles, all unpublished.`);
