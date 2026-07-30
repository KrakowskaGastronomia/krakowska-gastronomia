export const prerender = false;

import type { APIRoute } from 'astro';
import { readData, writeData } from '../../../../lib/cms';

export const PUT: APIRoute = async ({ params, request }) => {
  try {
    const body = await request.json() as Record<string, unknown>;
    const articles = await readData<Record<string, unknown>[]>('articles');
    const idx = articles.findIndex(a => a.id === params.id);

    if (idx === -1) {
      return new Response(JSON.stringify({ error: 'Nie znaleziono' }), { status: 404 });
    }

    articles[idx] = { ...articles[idx], ...body, id: params.id };
    await writeData('articles', articles);

    return new Response(JSON.stringify(articles[idx]), {
      headers: { 'Content-Type': 'application/json' },
    });
  } catch {
    return new Response(JSON.stringify({ error: 'Błąd zapisu' }), { status: 500 });
  }
};

export const DELETE: APIRoute = async ({ params }) => {
  try {
    const articles = await readData<Record<string, unknown>[]>('articles');
    const filtered = articles.filter(a => a.id !== params.id);
    await writeData('articles', filtered);

    return new Response(JSON.stringify({ ok: true }), {
      headers: { 'Content-Type': 'application/json' },
    });
  } catch {
    return new Response(JSON.stringify({ error: 'Błąd' }), { status: 500 });
  }
};
