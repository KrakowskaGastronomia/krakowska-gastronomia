export const prerender = false;

import type { APIRoute } from 'astro';
import { readData, writeData } from '../../../../lib/cms';

export const PUT: APIRoute = async ({ params, request }) => {
  try {
    const body = await request.json() as Record<string, unknown>;
    const rankings = await readData<Record<string, unknown>[]>('rankings');
    const idx = rankings.findIndex(r => r.id === params.id);

    if (idx === -1) {
      return new Response(JSON.stringify({ error: 'Nie znaleziono' }), { status: 404 });
    }

    rankings[idx] = { ...rankings[idx], ...body, id: params.id };
    await writeData('rankings', rankings);

    return new Response(JSON.stringify(rankings[idx]), {
      headers: { 'Content-Type': 'application/json' },
    });
  } catch {
    return new Response(JSON.stringify({ error: 'Błąd zapisu' }), { status: 500 });
  }
};

export const DELETE: APIRoute = async ({ params }) => {
  try {
    const rankings = await readData<Record<string, unknown>[]>('rankings');
    const filtered = rankings.filter(r => r.id !== params.id);
    await writeData('rankings', filtered);

    return new Response(JSON.stringify({ ok: true }), {
      headers: { 'Content-Type': 'application/json' },
    });
  } catch {
    return new Response(JSON.stringify({ error: 'Błąd' }), { status: 500 });
  }
};
