export const prerender = false;

import type { APIRoute } from 'astro';
import { readData, writeData, generateId, slugify } from '../../../../lib/cms';

export const GET: APIRoute = async () => {
  const rankings = await readData('rankings');
  return new Response(JSON.stringify(rankings), {
    headers: { 'Content-Type': 'application/json' },
  });
};

export const POST: APIRoute = async ({ request }) => {
  try {
    const body = await request.json() as Record<string, unknown>;
    const rankings = await readData<unknown[]>('rankings');

    const newRanking = {
      ...body,
      id: generateId(),
      slug: body.slug || slugify(body.title as string),
    };

    rankings.unshift(newRanking);
    await writeData('rankings', rankings);

    return new Response(JSON.stringify(newRanking), {
      status: 201,
      headers: { 'Content-Type': 'application/json' },
    });
  } catch {
    return new Response(JSON.stringify({ error: 'Błąd zapisu' }), { status: 500 });
  }
};
