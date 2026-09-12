import { courses } from './courses';

export interface PdfAsset {
  course: string;
  /** Ruta con slug, ej. "semana-2/deck-sobre-documentos" */
  id: string;
  /** Ultimo segmento del id, usado para derivar un titulo */
  filename: string;
  /** URL final (con hash) donde Vite sirve el archivo */
  url: string;
}

const pdfModules = import.meta.glob('/src/content/**/*.pdf', {
  eager: true,
  query: '?url',
  import: 'default',
}) as Record<string, string>;

const DIACRITICS_REGEX = new RegExp(
  '[' + String.fromCharCode(0x0300) + '-' + String.fromCharCode(0x036f) + ']',
  'g',
);

function slugifySegment(segment: string): string {
  return segment
    .normalize('NFD')
    .replace(DIACRITICS_REGEX, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

export function titleFromFilename(name: string): string {
  return name.replace(/[-_]+/g, ' ').replace(/\b\w/g, (char) => char.toUpperCase());
}

export function getPdfAssets(courseId: string): PdfAsset[] {
  const prefix = `/src/content/${courseId}/`;
  const assets: PdfAsset[] = [];

  for (const [path, url] of Object.entries(pdfModules)) {
    if (!path.startsWith(prefix)) continue;
    const relative = path.slice(prefix.length).replace(/\.pdf$/i, '');
    const segments = relative.split('/').map(slugifySegment);
    const id = segments.join('/');
    const filename = segments.at(-1) ?? id;
    assets.push({ course: courseId, id, filename, url });
  }

  return assets;
}

export function getAllPdfAssets(): PdfAsset[] {
  return courses.flatMap((course) => getPdfAssets(course.id));
}
