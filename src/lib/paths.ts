/** Ruta interna con el prefijo de la web (GitHub Pages puede publicarla en /repositorio/). */
export function path(to = ''): string {
  return `${import.meta.env.BASE_URL.replace(/\/$/, '')}/${to}`;
}
