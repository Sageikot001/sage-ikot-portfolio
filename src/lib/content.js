import { useEffect, useState } from 'react';
import { projects as localProjects } from '../content/projects';
import { experience as localExperience } from '../content/experience';

const url = import.meta.env.VITE_SUPABASE_URL;
const key = import.meta.env.VITE_SUPABASE_ANON_KEY;

async function read(table) {
  const res = await fetch(`${url}/rest/v1/${table}?select=*&published=eq.true&order=position.asc`, {
    headers: { apikey: key, Authorization: `Bearer ${key}` },
    signal: AbortSignal.timeout(6000),
  });
  if (!res.ok) throw new Error(`Supabase returned ${res.status} for ${table}`);
  return res.json();
}

// Database rows win over bundled ones with the same slug. Empty columns are
// ignored so a half-filled row can't blank out good content.
export function merge(local, remote) {
  const bySlug = new Map(local.map((item) => [item.slug, item]));
  for (const row of remote) {
    const filled = Object.fromEntries(
      Object.entries(row).filter(([, v]) => v !== null && v !== '' && !(Array.isArray(v) && v.length === 0)),
    );
    bySlug.set(row.slug, { stack: [], links: [], points: [], ...bySlug.get(row.slug), ...filled });
  }
  const order = new Map(remote.map((row) => [row.slug, row.position]));
  return [...bySlug.values()]
    .map((item, i) => ({ item, rank: order.get(item.slug) ?? i * 10 }))
    .sort((a, b) => a.rank - b.rank)
    .map(({ item }) => item);
}

let cache = { projects: localProjects, experience: localExperience };
let pending;

// The page renders from bundled content straight away. If the database is
// missing, slow or paused, visitors simply keep seeing that.
export function useContent() {
  const [content, setContent] = useState(cache);
  useEffect(() => {
    if (!url || !key) return undefined;
    let live = true;
    pending ??= Promise.all([read('projects'), read('experience')]).then(([p, e]) => {
      cache = { projects: merge(localProjects, p), experience: merge(localExperience, e) };
      return cache;
    });
    pending.then((next) => live && setContent(next)).catch((err) => console.warn(err.message));
    return () => {
      live = false;
    };
  }, []);
  return content;
}
