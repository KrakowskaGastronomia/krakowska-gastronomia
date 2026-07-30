export const prerender = false;

import type { APIRoute } from 'astro';
import { readData, writeData, generateId, slugify } from '../../../../lib/cms';

export const GET: APIRoute = async () => {
  const articles = await readData('articles');
  return new Response(JSON.stringify(articles), {
    headers: { 'Content-Type': 'application/json' },
  });
};

export const POST: APIRoute = async ({ request }) => {
  try {
    const body = await request.json() as Record<string, unknown>;
    const articles = await readData<unknown[]>('articles');

    const newArticle = {
      ...body,
      id: generateId(),
      slug: body.slug || slugify(body.title as string),
    };

    articles.unshift(newArticle);
    await writeData('articles', articles);

    return new Response(JSON.stringify(newArticle), {
      status: 201,
      headers: { 'Content-Type': 'application/json' },
    });
  } catch {
    return new Response(JSON.stringify({ error: 'Błąd zapisu' }), { status: 500 });
  }
};
