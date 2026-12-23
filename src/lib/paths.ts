const rawBase = (import.meta.env.BASE_URL ?? '/').replace(/\/+$/, '');
export const BASE_PATH = rawBase === '/' ? '' : rawBase;

export function withBase(path = '/'): string {
  if (!path || path === '/') {
    return BASE_PATH ? `${BASE_PATH}/` : '/';
  }
  const normalized = path.startsWith('/') ? path : `/${path}`;
  return `${BASE_PATH}${normalized}`;
}

export function stripBase(pathname: string): string {
  let p = pathname || '/';
  if (BASE_PATH && (p === BASE_PATH || p.startsWith(`${BASE_PATH}/`))) {
    p = p.slice(BASE_PATH.length) || '/';
  }
  if (p.length > 1) {
    p = p.replace(/\/+$/, '');
  }
  return p || '/';
}
