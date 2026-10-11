import type { APIRoute } from 'astro';

export const prerender = false;

const REPO = 'itako-alt/repositorio-derecho';
const VALID_COURSES = new Set(['derecho-civil-2', 'derecho-penal-3', 'filosofia-del-derecho']);
const MAX_SIZE = 4 * 1024 * 1024; // 4 MB, limite practico de la funcion serverless gratuita

function json(data: unknown, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { 'content-type': 'application/json' },
  });
}

function sanitizeFilename(name: string): string {
  // Conserva letras/numeros/espacios/guiones/puntos; descarta lo demas (rutas, caracteres raros).
  return name
    .split(/[/\\]/)
    .pop()!
    .replace(/[^\w\s.\-áéíóúÁÉÍÓÚñÑ]/g, '')
    .trim();
}

export const POST: APIRoute = async ({ request, cookies }) => {
  const authToken = import.meta.env.AUTH_TOKEN;
  const cookie = cookies.get('auth')?.value;
  if (!authToken || cookie !== authToken) {
    return json({ ok: false, error: 'No autenticado.' }, 401);
  }

  const githubToken = import.meta.env.GITHUB_TOKEN;
  if (!githubToken) {
    return json({ ok: false, error: 'Falta configurar GITHUB_TOKEN en el servidor.' }, 500);
  }

  let form: FormData;
  try {
    form = await request.formData();
  } catch {
    return json({ ok: false, error: 'No se pudo leer el formulario.' }, 400);
  }

  const course = String(form.get('course') ?? '');
  const week = Number(form.get('week') ?? '');
  const file = form.get('file');

  if (!VALID_COURSES.has(course)) {
    return json({ ok: false, error: 'Curso invalido.' }, 400);
  }
  if (!Number.isInteger(week) || week < 1 || week > 16) {
    return json({ ok: false, error: 'Semana invalida.' }, 400);
  }
  if (!(file instanceof File)) {
    return json({ ok: false, error: 'No se recibio ningun archivo.' }, 400);
  }

  const filename = sanitizeFilename(file.name);
  const ext = filename.split('.').pop()?.toLowerCase();
  if (ext !== 'md' && ext !== 'pdf') {
    return json({ ok: false, error: 'Solo se aceptan archivos .md o .pdf.' }, 400);
  }
  if (file.size > MAX_SIZE) {
    return json(
      { ok: false, error: `El archivo pesa ${(file.size / 1024 / 1024).toFixed(1)} MB; el limite es 4 MB.` },
      400,
    );
  }

  const bytes = new Uint8Array(await file.arrayBuffer());
  let binary = '';
  for (const byte of bytes) binary += String.fromCharCode(byte);
  const base64Content = btoa(binary);

  const pathSegments = ['src', 'content', course, `semana-${week}`, filename];
  const apiPath = pathSegments.map(encodeURIComponent).join('/');
  const apiUrl = `https://api.github.com/repos/${REPO}/contents/${apiPath}`;
  const githubHeaders = {
    Authorization: `Bearer ${githubToken}`,
    Accept: 'application/vnd.github+json',
    'X-GitHub-Api-Version': '2022-11-28',
  };

  // Si el archivo ya existe en esa ruta, GitHub exige su sha actual para sobrescribirlo.
  let existingSha: string | undefined;
  const existing = await fetch(`${apiUrl}?ref=main`, { headers: githubHeaders });
  if (existing.ok) {
    const data = (await existing.json()) as { sha?: string };
    existingSha = data.sha;
  }

  const commitRes = await fetch(apiUrl, {
    method: 'PUT',
    headers: { ...githubHeaders, 'content-type': 'application/json' },
    body: JSON.stringify({
      message: `Sube ${filename} vía la web (${course}, semana ${week})`,
      content: base64Content,
      branch: 'main',
      ...(existingSha ? { sha: existingSha } : {}),
    }),
  });

  if (!commitRes.ok) {
    const errBody = await commitRes.text();
    return json({ ok: false, error: `GitHub rechazo la subida: ${errBody}` }, 502);
  }

  return json({ ok: true, path: pathSegments.join('/') });
};
