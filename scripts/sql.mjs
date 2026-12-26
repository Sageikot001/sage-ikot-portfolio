const quote = (s) => `'${String(s).replaceAll("'", "''")}'`;

function value(column, v) {
  if (v === undefined || v === null) return 'default';
  if (column === 'links' || column === 'system') return `${quote(JSON.stringify(v))}::jsonb`;
  if (Array.isArray(v)) return v.length ? `array[${v.map(quote).join(', ')}]::text[]` : `'{}'::text[]`;
  if (typeof v === 'number' || typeof v === 'boolean') return String(v);
  return quote(v);
}

// Re-running is safe: existing slugs are left as they are.
export function insert(table, columns, rows) {
  if (!rows.length) return `-- no rows for ${table}\n`;
  const values = rows.map((r) => `  (${columns.map((c) => value(c, r[c])).join(', ')})`).join(',\n');
  return `insert into public.${table} (${columns.join(', ')}) values\n${values}\non conflict (slug) do nothing;\n`;
}

export const PROJECT = ['slug', 'name', 'tier', 'role', 'status', 'year', 'summary', 'problem', 'did', 'system', 'stack', 'image', 'image_style', 'image_bg', 'links', 'position', 'published'];
export const EXPERIENCE = ['slug', 'company', 'title', 'dates', 'points', 'icon', 'icon_bg', 'position', 'published'];
