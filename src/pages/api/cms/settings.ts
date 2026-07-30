export const prerender = false;

import type { APIRoute } from 'astro';
import { readData, writeData } from '../../../lib/cms';
import bcrypt from 'bcryptjs';

export const GET: APIRoute = async () => {
  const settings = await readData('settings');
  return new Response(JSON.stringify(settings), {
    headers: { 'Content-Type': 'application/json' },
  });
};

export const PUT: APIRoute = async ({ request }) => {
  try {
    const body = await request.json() as Record<string, unknown> & { newPassword?: string };

    if (body.newPassword) {
      const users = await readData<{ hash: string }>('users');
      const oldValid = bcrypt.compareSync(body.oldPassword as string, users.hash);
      if (!oldValid) {
        return new Response(JSON.stringify({ error: 'Stare hasło jest nieprawidłowe' }), { status: 400 });
      }
      users.hash = bcrypt.hashSync(body.newPassword, 10);
      await writeData('users', users);
      delete body.newPassword;
      delete body.oldPassword;
      delete body.confirmPassword;
    }

    await writeData('settings', body);

    return new Response(JSON.stringify({ ok: true }), {
      headers: { 'Content-Type': 'application/json' },
    });
  } catch {
    return new Response(JSON.stringify({ error: 'Błąd zapisu' }), { status: 500 });
  }
};
