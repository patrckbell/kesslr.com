const roleMotion = matchMedia('(prefers-reduced-motion: no-preference)');

for (const row of document.querySelectorAll('.roles-table tbody tr:has(.role-link)')) {
  row.addEventListener('pointerenter', animateRoleMarker);
  row.addEventListener('pointerleave', animateRoleMarker);
}

function animateRoleMarker(event) {
  if (event.pointerType !== 'mouse' || !roleMotion.matches) return;

  const row = event.currentTarget;
  const marker = row.querySelector('.role-marker');
  if (!marker.animate || !marker.getClientRects().length) return;

  const entering = event.type === 'pointerenter';
  const bounds = row.getBoundingClientRect();
  const adjacent = event.relatedTarget?.closest?.('tr');
  const fromTop = adjacent?.parentElement === row.parentElement
    ? adjacent.getBoundingClientRect().top < bounds.top
    : event.clientY < bounds.top + bounds.height / 2;
  const hidden = fromTop ? 'inset(0 0 100% 0)' : 'inset(100% 0 0 0)';
  const visible = 'inset(0)';
  const running = marker.getAnimations();
  const from = running.length ? getComputedStyle(marker).clipPath : entering ? hidden : visible;

  for (const animation of running) animation.cancel();
  if (row.querySelector(':focus-visible')) return;

  marker.animate([{ clipPath: from }, { clipPath: entering ? visible : hidden }], {
    duration: 160,
    easing: 'ease-out',
  });
}
