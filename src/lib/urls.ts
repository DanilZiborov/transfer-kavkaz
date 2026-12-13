const base = import.meta.env.BASE_URL.replace(/\/?$/, '/');

export function localUrl(path = '') {
  return `${base}${path}`;
}

export function routeUrl(id: string) {
  return localUrl(`routes/${id}/`);
}

export function excursionUrl(id?: string) {
  return localUrl(id ? `excursions/${id}/` : 'excursions/');
}

export const indexable = import.meta.env.SITE_INDEXABLE === 'true';
