import { readFile } from 'node:fs/promises';
import { join } from 'node:path';

const supabaseUrl = process.env.SUPABASE_URL;
const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
const dataDir = process.env.CMS_DATA_DIR || join(process.cwd(), 'cms-data');
const documents = [
  'articles',
  'hero-slides',
  'pages',
  'rankings',
  'settings',
  'users',
  'venues',
];

if (!supabaseUrl || !supabaseKey) {
  console.error('Missing SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY.');
  process.exit(1);
}

for (const id of documents) {
  const filePath = join(dataDir, `${id}.json`);
  const data = JSON.parse(await readFile(filePath, 'utf-8'));
  const response = await fetch(`${supabaseUrl}/rest/v1/cms_documents`, {
    method: 'POST',
    headers: {
      apikey: supabaseKey,
      Authorization: `Bearer ${supabaseKey}`,
      'Content-Type': 'application/json',
      Prefer: 'resolution=merge-duplicates',
    },
    body: JSON.stringify({ id, data }),
  });

  if (!response.ok) {
    const error = await response.text();
    throw new Error(`Failed to seed ${id}: ${response.status} ${error}`);
  }

  console.log(`Seeded ${id}`);
}
