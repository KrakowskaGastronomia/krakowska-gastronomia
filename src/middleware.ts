import { defineMiddleware } from 'astro:middleware';

const SESSION_COOKIE = 'cms_session';
const SESSION_TOKEN = 'kg_cms_authenticated_2024';

export const onRequest = defineMiddleware(async (context, next) => {
  const { pathname } = context.url;

  const isAdminRoute = pathname.startsWith('/admin') && pathname !== '/admin/login';
  const isProtectedApi = pathname.startsWith('/api/cms') && !pathname.startsWith('/api/cms/auth');

  if (isAdminRoute || isProtectedApi) {
    const cookie = context.cookies.get(SESSION_COOKIE);
    if (!cookie || cookie.value !== SESSION_TOKEN) {
      if (isAdminRoute) {
        return context.redirect('/admin/login');
      }
      return new Response(JSON.stringify({ error: 'Unauthorized' }), {
        status: 401,
        headers: { 'Content-Type': 'application/json' },
      });
    }
  }

  return next();
});
