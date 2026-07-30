export const prerender = false;

import type { APIRoute } from 'astro';
import { readData, writeData } from '../../../../lib/cms';

export const PUT: APIRoute = async ({ params, request }) => {
  try {
    const body = await request.json() as Record<string, unknown>;
    const venues = await readData<Record<string, unknown>[]>('venues');
    const idx = venues.findIndex(v => v.id === params.id);

    if (idx === -1) {
      return new Response(JSON.stringify({ error: 'Nie znaleziono' }), { status: 404 });
    }

    venues[idx] = { ...venues[idx], ...body, id: params.id };
    await writeData('venues', venues);

    return new Response(JSON.stringify(venues[idx]), {
      headers: { 'Content-Type': 'application/json' },
    });
  } catch {
    return new Response(JSON.stringify({ error: 'Błąd zapisu' }), { status: 500 });
  }
};

export const DELETE: APIRoute = async ({ params }) => {
  try {
    const venues = await readData<Record<string, unknown>[]>('venues');
    const filtered = venues.filter(v => v.id !== params.id);
    await writeData('venues', filtered);

    return new Response(JSON.stringify({ ok: true }), {
      headers: { 'Content-Type': 'application/json' },
    });
  } catch {
    return new Response(JSON.stringify({ error: 'Błąd' }), { status: 500 });
  }
};
