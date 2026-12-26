export function withBase(path: string): string {
  if (!path || /^(?:https?:|mailto:|tel:|#)/.test(path)) return path;
  const rawBase = import.meta.env.BASE_URL || '/';
  const base = rawBase.endsWith('/') ? rawBase : `${rawBase}/`;
  const clean = path.replace(/^\/+/, '');
  return `${base}${clean}`;
}
