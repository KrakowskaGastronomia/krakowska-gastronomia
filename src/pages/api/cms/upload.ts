export const prerender = false;

import type { APIRoute } from 'astro';
import { writeFileSync, mkdirSync } from 'fs';
import { join, extname } from 'path';
import { generateId, getUploadDir, uploadCmsFile } from '../../../lib/cms';

export const POST: APIRoute = async ({ request }) => {
  try {
    const formData = await request.formData();
    const file = formData.get('file') as File;

    if (!file) {
      return new Response(JSON.stringify({ error: 'Brak pliku' }), { status: 400 });
    }

    const allowedTypes = ['image/jpeg', 'image/png', 'image/webp', 'image/gif', 'image/avif'];
    if (!allowedTypes.includes(file.type)) {
      return new Response(JSON.stringify({ error: 'Niedozwolony typ pliku' }), { status: 400 });
    }

    const ext = extname(file.name) || '.jpg';
    const filename = `${generateId()}${ext}`;
    const supabaseUrl = await uploadCmsFile(filename, file);

    if (supabaseUrl) {
      return new Response(JSON.stringify({ url: supabaseUrl }), {
        status: 201,
        headers: { 'Content-Type': 'application/json' },
      });
    }

    const uploadDir = getUploadDir();

    mkdirSync(uploadDir, { recursive: true });

    const buffer = Buffer.from(await file.arrayBuffer());
    writeFileSync(join(uploadDir, filename), buffer);

    return new Response(JSON.stringify({ url: `/uploads/${filename}` }), {
      status: 201,
      headers: { 'Content-Type': 'application/json' },
    });
  } catch {
    return new Response(JSON.stringify({ error: 'Błąd uploadu' }), { status: 500 });
  }
};
