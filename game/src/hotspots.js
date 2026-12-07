// Hotspots: the clickable things in the scene.
// Mouse, touch and keyboard all reach the same actions: clicking a
// hotspot, pressing Enter on it while it has focus, or pressing its
// number key (1 cupboard, 2 oil can, 3 lamp, 4 Mara) all do one thing.

export const HOTSPOT_ORDER = ['cupboard', 'oilcan', 'lamp', 'mara'];

export function wireHotspots(handlers) {
  const byId = new Map();
  for (const el of document.querySelectorAll('.hotspot')) {
    const id = el.dataset.hotspot;
    byId.set(id, el);
    el.addEventListener('click', () => handlers[id]?.());
    el.addEventListener('keydown', (event) => {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        handlers[id]?.();
      }
    });
    el.addEventListener('mouseenter', () => el.classList.add('armed'));
    el.addEventListener('mouseleave', () => el.classList.remove('armed'));
    el.addEventListener('focus', () => el.classList.add('armed'));
    el.addEventListener('blur', () => el.classList.remove('armed'));
  }

  document.addEventListener('keydown', (event) => {
    const index = ['1', '2', '3', '4'].indexOf(event.key);
    if (index === -1) return;
    const id = HOTSPOT_ORDER[index];
    const el = byId.get(id);
    if (!el) return;
    el.classList.add('armed');
    window.setTimeout(() => el.classList.remove('armed'), 350);
    handlers[id]?.();
  });

  return byId;
}

/** Stop a hotspot from sparkling once it has been used up. */
export function markHotspotDone(id) {
  const el = document.querySelector(`.hotspot[data-hotspot="${id}"]`);
  el?.classList.add('done');
}
