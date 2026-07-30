export const prerender = false;

import type { APIRoute } from 'astro';
import bcrypt from 'bcryptjs';
import { readData } from '../../../../lib/cms';

const SESSION_COOKIE = 'cms_session';
const SESSION_TOKEN = 'kg_cms_authenticated_2024';

export const POST: APIRoute = async ({ request, cookies }) => {
  try {
    const body = await request.json() as { password?: string };
    const { password } = body;

    if (!password) {
      return new Response(JSON.stringify({ error: 'Brak hasła' }), {
        status: 400,
        headers: { 'Content-Type': 'application/json' },
      });
    }

    const users = await readData<{ hash: string }>('users');
    const valid = bcrypt.compareSync(password, users.hash);

    if (!valid) {
      return new Response(JSON.stringify({ error: 'Nieprawidłowe hasło' }), {
        status: 401,
        headers: { 'Content-Type': 'application/json' },
      });
    }

    cookies.set(SESSION_COOKIE, SESSION_TOKEN, {
      path: '/',
      httpOnly: true,
      maxAge: 60 * 60 * 24,
      sameSite: 'lax',
    });

    return new Response(JSON.stringify({ ok: true }), {
      status: 200,
      headers: { 'Content-Type': 'application/json' },
    });
  } catch {
    return new Response(JSON.stringify({ error: 'Błąd serwera' }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' },
    });
  }
};
