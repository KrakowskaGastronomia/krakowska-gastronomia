export const prerender = false;

import type { APIRoute } from 'astro';
import { readData, writeData } from '../../../../lib/cms';

export const GET: APIRoute = async ({ params }) => {
  const pages = await readData<Record<string, unknown>>('pages');
  const pageData = pages[params.page as string];

  if (!pageData) {
    return new Response(JSON.stringify({ error: 'Strona nie znaleziona' }), { status: 404 });
  }

  return new Response(JSON.stringify(pageData), {
    headers: { 'Content-Type': 'application/json' },
  });
};

export const PUT: APIRoute = async ({ params, request }) => {
  try {
    const body = await request.json();
    const pages = await readData<Record<string, unknown>>('pages');
    pages[params.page as string] = body;
    await writeData('pages', pages);

    return new Response(JSON.stringify({ ok: true }), {
      headers: { 'Content-Type': 'application/json' },
    });
  } catch {
    return new Response(JSON.stringify({ error: 'Błąd zapisu' }), { status: 500 });
  }
};
