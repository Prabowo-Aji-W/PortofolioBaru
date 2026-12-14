/** True when a link or path has a real value (not null, empty, or '#'). */
export function isAvailable(value) {
  return typeof value === 'string' && value.trim() !== '' && value.trim() !== '#';
}

/** Resolves a path inside /public so it also works when deployed under a sub-path. */
export function assetUrl(path) {
  if (!isAvailable(path)) return null;
  if (/^(https?:|data:|blob:)/i.test(path)) return path;
  return `${import.meta.env.BASE_URL}${path.replace(/^\.?\/+/, '')}`;
}

export function mailto(address, { subject, body } = {}) {
  if (!isAvailable(address)) return null;
  const params = new URLSearchParams();
  if (subject) params.set('subject', subject);
  if (body) params.set('body', body);
  const query = params.toString().replace(/\+/g, '%20');
  return `mailto:${address}${query ? `?${query}` : ''}`;
}
