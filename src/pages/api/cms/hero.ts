export const prerender = false;

import type { APIRoute } from 'astro';
import { readData, writeData } from '../../../lib/cms';

export const GET: APIRoute = async () => {
  const slides = await readData('hero-slides');
  return new Response(JSON.stringify(slides), {
    headers: { 'Content-Type': 'application/json' },
  });
};

export const PUT: APIRoute = async ({ request }) => {
  try {
    const body = await request.json();
    await writeData('hero-slides', body);

    return new Response(JSON.stringify({ ok: true }), {
      headers: { 'Content-Type': 'application/json' },
    });
  } catch {
    return new Response(JSON.stringify({ error: 'Błąd zapisu' }), { status: 500 });
  }
};
