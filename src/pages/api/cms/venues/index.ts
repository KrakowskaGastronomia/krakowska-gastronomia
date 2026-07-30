export const prerender = false;

import type { APIRoute } from 'astro';
import { readData, writeData, generateId, slugify } from '../../../../lib/cms';

export const GET: APIRoute = async () => {
  const venues = await readData('venues');
  return new Response(JSON.stringify(venues), {
    headers: { 'Content-Type': 'application/json' },
  });
};

export const POST: APIRoute = async ({ request }) => {
  try {
    const body = await request.json() as Record<string, unknown>;
    const venues = await readData<unknown[]>('venues');

    const newVenue = {
      ...body,
      id: generateId(),
      slug: body.slug || slugify(body.name as string),
    };

    venues.push(newVenue);
    await writeData('venues', venues);

    return new Response(JSON.stringify(newVenue), {
      status: 201,
      headers: { 'Content-Type': 'application/json' },
    });
  } catch {
    return new Response(JSON.stringify({ error: 'Błąd zapisu' }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' },
    });
  }
};
