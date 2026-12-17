/* Optional. In an SPA call the returned cleanup when removing the host. */
export function observeFog(root = document) {
  const layers = Array.from(root.querySelectorAll('.fog-bg'));
  const visible = new Set(layers);
  function sync() {
    layers.forEach(el => el.toggleAttribute('data-fog-off', document.hidden || !visible.has(el)));
  }
  const observer = 'IntersectionObserver' in window ? new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (entry.isIntersecting) visible.add(entry.target);
      else visible.delete(entry.target);
    }
    sync();
  }) : null;
  layers.forEach(el => observer?.observe(el));
  document.addEventListener('visibilitychange', sync);
  sync();
  return () => {
    observer?.disconnect();
    document.removeEventListener('visibilitychange', sync);
    layers.forEach(el => el.removeAttribute('data-fog-off'));
  };
}
