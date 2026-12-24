// Short unique id with an optional prefix, e.g. createId('m') -> "m_lx3k9a2f".
export function createId(prefix = '') {
  const random = Math.random().toString(36).slice(2, 6);
  return `${prefix}${prefix ? '_' : ''}${Date.now().toString(36)}${random}`;
}
