import { readFile, writeFile } from 'node:fs/promises';
import { join } from 'node:path';

const dataDir = process.env.CMS_DATA_DIR || join(process.cwd(), 'cms-data');
const outputPath = join(process.cwd(), 'supabase', 'setup-with-data.sql');
const documents = [
  'articles',
  'hero-slides',
  'pages',
  'rankings',
  'settings',
  'users',
  'venues',
];

function sqlString(value) {
  return String(value).replaceAll("'", "''");
}

const statements = [
  await readFile(join(process.cwd(), 'supabase', 'schema.sql'), 'utf-8'),
  '',
];

for (const id of documents) {
  const raw = await readFile(join(dataDir, `${id}.json`), 'utf-8');
  statements.push(
    `insert into public.cms_documents (id, data) values ('${sqlString(id)}', '${sqlString(raw)}'::jsonb) on conflict (id) do update set data = excluded.data;`,
  );
}

await writeFile(outputPath, `${statements.join('\n')}\n`, 'utf-8');
console.log(outputPath);
