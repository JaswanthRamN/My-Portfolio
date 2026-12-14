export const SKINS = [
  { id: 'notebook', label: 'Notebook' },
  { id: 'executive', label: 'Executive' },
  { id: 'terminal', label: 'Terminal' },
  { id: 'blueprint', label: 'Blueprint' },
];

export function getSkin() {
  if (typeof document === 'undefined') return 'notebook';
  return document.documentElement.getAttribute('data-skin') || 'notebook';
}

export function setSkin(id) {
  if (!SKINS.some((s) => s.id === id)) return;
  document.documentElement.setAttribute('data-skin', id);
  try { localStorage.setItem('skin', id); } catch (e) {}
  window.dispatchEvent(new Event('portfolio:skin'));
}
