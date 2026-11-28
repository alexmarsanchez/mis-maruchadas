import { getCollection } from 'astro:content';

/** Construye enlaces internos respetando la carpeta base de GitHub Pages. */
export function url(path = '') {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  const clean = path.replace(/^\//, '');
  return `${base}/${clean}`;
}

/** Convierte "Fe y gratitud" en "fe-y-gratitud" para las direcciones web. */
export function slugify(text: string) {
  return text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');
}

export function formatearFecha(fecha: Date) {
  return fecha.toLocaleDateString('es-ES', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  });
}

/** Todos los relatos publicados, del más reciente al más antiguo. */
export async function relatosPublicados() {
  const todos = await getCollection('relatos', ({ data }) => !data.borrador);
  return todos.sort((a, b) => b.data.fecha.valueOf() - a.data.fecha.valueOf());
}

export async function todasLasEtiquetas() {
  const relatos = await relatosPublicados();
  const mapa = new Map<string, number>();
  for (const r of relatos) for (const e of r.data.etiquetas) mapa.set(e, (mapa.get(e) ?? 0) + 1);
  return [...mapa.entries()].sort((a, b) => a[0].localeCompare(b[0], 'es'));
}
