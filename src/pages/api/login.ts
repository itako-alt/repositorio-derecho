import type { APIRoute } from 'astro';

export const prerender = false;

export const POST: APIRoute = async ({ request, cookies, redirect }) => {
  const form = await request.formData();
  const password = String(form.get('password') ?? '');
  const next = String(form.get('next') ?? '/');

  const expectedPassword = import.meta.env.SITE_PASSWORD;
  const authToken = import.meta.env.AUTH_TOKEN;

  if (!expectedPassword || !authToken) {
    return new Response('Falta configurar SITE_PASSWORD o AUTH_TOKEN en el servidor.', {
      status: 500,
    });
  }

  if (password !== expectedPassword) {
    return redirect(`/login?error=1&next=${encodeURIComponent(next)}`);
  }

  cookies.set('auth', authToken, {
    path: '/',
    httpOnly: true,
    secure: import.meta.env.PROD,
    sameSite: 'lax',
    maxAge: 60 * 60 * 24 * 180, // 180 dias
  });

  return redirect(next || '/');
};
