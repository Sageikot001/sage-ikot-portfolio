// Turns the bundled content into supabase/seed.sql.
import { writeFileSync } from 'node:fs';
import { projects } from '../src/content/projects.js';
import { experience } from '../src/content/experience.js';
import { EXPERIENCE, PROJECT, insert } from './sql.mjs';

const live = (rows) => rows.map((r, i) => ({ ...r, position: i * 10, published: true }));
writeFileSync('supabase/seed.sql', `${insert('projects', PROJECT, live(projects))}\n${insert('experience', EXPERIENCE, live(experience))}`);
console.log(`Wrote supabase/seed.sql: ${projects.length} projects, ${experience.length} roles.`);
