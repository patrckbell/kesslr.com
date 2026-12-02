const motionPreference = matchMedia('(prefers-reduced-motion: no-preference)');

if (motionPreference.matches) {
  const hiringBanner = document.querySelector('.hiring-banner');
  if (hiringBanner) playPixelReveal(hiringBanner, { duration: 420, stagger: 60 });
  const heroTitle = document.querySelector('[data-pixel-reveal]');
  if (heroTitle) playPixelReveal(heroTitle);
  watchViewport();
}

function watchViewport() {
  if (!('IntersectionObserver' in window)) return;

  const targets = document.querySelectorAll('[data-type-on-view]');
  const observer = new IntersectionObserver((entries) => {
    for (const { target, isIntersecting } of entries) {
      if (!isIntersecting) continue;
      observer.unobserve(target);

      target.dataset.typeState = 'typing';
    }
  }, { rootMargin: '0px 0px -6% 0px', threshold: 0.16 });

  for (const target of targets) {
    target.style.setProperty('--letter-count', target.textContent.trim().length);
    target.dataset.typeState = 'waiting';
    observer.observe(target);
  }
  const chart = document.querySelector('[data-chart-on-view]');
  const chartObserver = chart && watchChart(chart);

  motionPreference.addEventListener('change', () => {
    if (motionPreference.matches) return;
    observer.disconnect();
    chartObserver?.disconnect();
    for (const target of targets) delete target.dataset.typeState;
    if (chart) delete chart.dataset.chartState;
  });
}

function watchChart(chart) {
  const midpoint = chart.parentElement.querySelector('.chart-midpoint');
  if (!midpoint) return;

  const headerHeight = document.querySelector('.site-header')?.offsetHeight ?? 0;
  const bannerHeight = document.querySelector('.hiring-banner')?.offsetHeight ?? 0;
  const observer = new IntersectionObserver(([entry]) => {
    if (!entry.isIntersecting || !motionPreference.matches) return;
    observer.disconnect();
    chart.dataset.chartState = 'drawing';
  }, { rootMargin: `-${headerHeight}px 0px -${bannerHeight}px 0px` });

  chart.dataset.chartState = 'waiting';
  observer.observe(midpoint);
  return observer;
}

async function playPixelReveal(target, { duration = 670, stagger = 112 } = {}) {
  target.dataset.pixelState = 'waiting';
  await Promise.race([document.fonts?.ready, new Promise((resolve) => setTimeout(resolve, 240))]);
  delete target.dataset.pixelState;
  if (!motionPreference.matches || document.hidden || target.getBoundingClientRect().bottom < 0) return;

  const lines = [...target.children].map((element) => ({ element, width: element.getBoundingClientRect().width }));
  const cell = Math.max(4, Math.round(parseFloat(getComputedStyle(target).fontSize) / 13));
  const start = performance.now();
  target.dataset.pixelState = 'playing';

  function drawFrame(now) {
    const elapsed = now - start;
    if (!motionPreference.matches || elapsed >= duration + stagger * (lines.length - 1)) {
      for (const { element } of lines) element.style.removeProperty('clip-path');
      delete target.dataset.pixelState;
      return;
    }

    lines.forEach(({ element, width }, index) => {
      const progress = Math.min(1, Math.max(0, (elapsed - index * stagger) / duration));
      const front = width * (1 - (1 - progress) ** 1.8);
      const edge = Math.floor(front / cell) * cell;
      element.style.clipPath = pixelFront(width, edge, cell, progress);
    });
    requestAnimationFrame(drawFrame);
  }

  drawFrame(start);
}

function pixelFront(width, edge, cell, progress) {
  if (progress === 0) return 'inset(-20% 100% -20% 0)';
  if (progress === 1) return 'none';

  const bands = [0, 2, 0, -1, 1, -2, 1];
  const points = ['-2% -16%'];
  bands.forEach((offset, index) => {
    const x = Math.max(0, Math.min(width + cell, edge + offset * cell));
    const top = -16 + index * 20;
    points.push(`${x}px ${top}%`, `${x}px ${top + 20}%`);
  });
  points.push('-2% 124%');
  return `polygon(${points.join(',')})`;
}
