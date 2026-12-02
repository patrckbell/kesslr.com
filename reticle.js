const finePointer = matchMedia('(any-hover: hover) and (any-pointer: fine)');
const reticleRoot = document.documentElement;
const reticle = document.createElement('div');
reticle.className = 'reticle-cursor';
reticle.setAttribute('aria-hidden', 'true');
const arms = ['north', 'east', 'south', 'west'].map((direction) => `
  <rect class="reticle-arm reticle-${direction}" width="1.5" height="7"/>
  <rect class="reticle-arm reticle-${direction} reticle-branch" width="7" height="1.5"/>
`).join('');
reticle.innerHTML = `<svg width="0" height="0"><defs><clipPath id="reticle-clip" shape-rendering="geometricPrecision">
  ${arms}<rect x="13" y="13" width="1" height="1"/>
</clipPath></defs></svg><span class="reticle-ink"></span>`;
document.body.append(reticle);

function hideReticle() {
  reticleRoot.removeAttribute('data-reticle-visible');
}

function updateReticle(event) {
  const target = event.target;
  if (!finePointer.matches || event.pointerType !== 'mouse' || !(target instanceof Element)) {
    hideReticle();
    return;
  }

  const control = target.closest('a[href], button:not(:disabled), summary');
  if (target.closest('input, textarea, select, [contenteditable]:not([contenteditable="false"])') ||
      (!control && target.closest('h1, h2, h3, p'))) {
    hideReticle();
    return;
  }

  // A modal sits above the page. Put its pointer in the same layer.
  const host = target.closest('dialog[open]') ?? document.body;
  if (reticle.parentElement !== host) host.append(reticle);
  reticle.toggleAttribute('data-active', Boolean(control));

  // Snap the graphic to the physical pixel grid without easing its position.
  const ratio = window.devicePixelRatio || 1;
  const x = Math.round((event.clientX - 14) * ratio) / ratio;
  const y = Math.round((event.clientY - 14) * ratio) / ratio;
  reticle.style.transform = `translate3d(${x}px, ${y}px, 0)`;
  reticleRoot.toggleAttribute('data-reticle-visible', true);
}

document.addEventListener('pointermove', updateReticle, { passive: true });
document.addEventListener('pointerover', updateReticle, { passive: true });
document.addEventListener('pointerout', (event) => {
  if (!event.relatedTarget) hideReticle();
});
document.addEventListener('pointercancel', hideReticle);
document.addEventListener('close', (event) => {
  if (reticle.parentElement !== event.target) return;
  hideReticle();
  document.body.append(reticle);
}, true);
window.addEventListener('blur', hideReticle);
finePointer.addEventListener('change', hideReticle);
