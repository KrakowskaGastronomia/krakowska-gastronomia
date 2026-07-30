import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'fs';
import { join } from 'path';

const DATA_DIR = process.env.CMS_DATA_DIR || join(process.cwd(), 'cms-data');
const SUPABASE_URL = process.env.SUPABASE_URL;
const SUPABASE_KEY = process.env.SUPABASE_SERVICE_ROLE_KEY;
const SUPABASE_STORAGE_BUCKET = process.env.SUPABASE_STORAGE_BUCKET || 'cms-uploads';

function hasSupabaseConfig(): boolean {
  return Boolean(SUPABASE_URL && SUPABASE_KEY);
}

function getSupabaseHeaders(extraHeaders?: HeadersInit): HeadersInit {
  return {
    apikey: SUPABASE_KEY!,
    Authorization: `Bearer ${SUPABASE_KEY}`,
    ...extraHeaders,
  };
}

function readLocalData<T>(file: string): T {
  const path = join(DATA_DIR, `${file}.json`);
  return JSON.parse(readFileSync(path, 'utf-8')) as T;
}

function writeLocalData<T>(file: string, data: T): void {
  if (!existsSync(DATA_DIR)) {
    mkdirSync(DATA_DIR, { recursive: true });
  }

  const path = join(DATA_DIR, `${file}.json`);
  writeFileSync(path, JSON.stringify(data, null, 2), 'utf-8');
}

export async function readData<T>(file: string): Promise<T> {
  if (SUPABASE_URL && !SUPABASE_KEY) {
    throw new Error('SUPABASE_SERVICE_ROLE_KEY is required when SUPABASE_URL is set.');
  }

  if (!hasSupabaseConfig()) {
    return readLocalData<T>(file);
  }

  const url = `${SUPABASE_URL}/rest/v1/cms_documents?id=eq.${encodeURIComponent(file)}&select=data`;
  const response = await fetch(url, {
    headers: getSupabaseHeaders(),
  });

  if (!response.ok) {
    throw new Error(`Supabase read failed for ${file}: ${response.status}`);
  }

  const rows = await response.json() as Array<{ data: T }>;
  if (!rows[0]) {
    return readLocalData<T>(file);
  }

  return rows[0].data;
}

export async function writeData<T>(file: string, data: T): Promise<void> {
  if (SUPABASE_URL && !SUPABASE_KEY) {
    throw new Error('SUPABASE_SERVICE_ROLE_KEY is required when SUPABASE_URL is set.');
  }

  if (!hasSupabaseConfig()) {
    writeLocalData(file, data);
    return;
  }

  const response = await fetch(`${SUPABASE_URL}/rest/v1/cms_documents`, {
    method: 'POST',
    headers: getSupabaseHeaders({
      'Content-Type': 'application/json',
      Prefer: 'resolution=merge-duplicates',
    }),
    body: JSON.stringify({ id: file, data }),
  });

  if (!response.ok) {
    throw new Error(`Supabase write failed for ${file}: ${response.status}`);
  }
}

export function getUploadDir(): string {
  if (process.env.CMS_UPLOAD_DIR) {
    return process.env.CMS_UPLOAD_DIR;
  }

  const productionUploadDir = join(process.cwd(), 'dist', 'client', 'uploads');
  if (existsSync(join(process.cwd(), 'dist', 'client'))) {
    return productionUploadDir;
  }

  return join(process.cwd(), 'public', 'uploads');
}

export async function uploadCmsFile(filename: string, file: File): Promise<string | null> {
  if (SUPABASE_URL && !SUPABASE_KEY) {
    throw new Error('SUPABASE_SERVICE_ROLE_KEY is required when SUPABASE_URL is set.');
  }

  if (!hasSupabaseConfig()) {
    return null;
  }

  const safeFilename = filename.replace(/[^a-zA-Z0-9._-]/g, '-');
  const objectPath = `uploads/${safeFilename}`;
  const response = await fetch(
    `${SUPABASE_URL}/storage/v1/object/${SUPABASE_STORAGE_BUCKET}/${objectPath}`,
    {
      method: 'POST',
      headers: getSupabaseHeaders({
        'Content-Type': file.type || 'application/octet-stream',
        'x-upsert': 'true',
      }),
      body: Buffer.from(await file.arrayBuffer()),
    },
  );

  if (!response.ok) {
    throw new Error(`Supabase upload failed: ${response.status}`);
  }

  return `${SUPABASE_URL}/storage/v1/object/public/${SUPABASE_STORAGE_BUCKET}/${objectPath}`;
}

export function generateId(): string {
  return Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
}

export function slugify(str: string): string {
  return str
    .toLowerCase()
    .replace(/ą/g, 'a').replace(/ć/g, 'c').replace(/ę/g, 'e')
    .replace(/ł/g, 'l').replace(/ń/g, 'n').replace(/ó/g, 'o')
    .replace(/ś/g, 's').replace(/ź/g, 'z').replace(/ż/g, 'z')
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .trim();
}
