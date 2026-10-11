import { defineMiddleware } from 'astro:middleware';

const PUBLIC_PREFIXES = ['/login', '/api/login', '/_astro', '/favicon'];

export const onRequest = defineMiddleware((context, next) => {
  const { pathname } = context.url;

  if (PUBLIC_PREFIXES.some((prefix) => pathname.startsWith(prefix))) {
    return next();
  }

  const expected = import.meta.env.AUTH_TOKEN;
  const cookie = context.cookies.get('auth')?.value;

  if (expected && cookie === expected) {
    return next();
  }

  const nextUrl = encodeURIComponent(pathname + context.url.search);
  return context.redirect(`/login?next=${nextUrl}`);
});
