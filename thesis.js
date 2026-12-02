const contents = document.querySelector('.essay-contents');
const contentsRail = contents.parentElement;
const essayLayout = contentsRail.parentElement;
const essayHeader = document.querySelector('.site-header');
const desktopContents = matchMedia('(width > 58rem)');
const essaySections = [...contents.querySelectorAll('a')].map((link) => ({
  link,
  section: document.getElementById(link.hash.slice(1)),
}));

let currentSectionLink = contents.querySelector('[aria-current="location"]');
let scheduled = false;

function updateCurrentSection() {
  scheduled = false;
  const viewportMidpoint = window.innerHeight / 2;
  let nearestLink = essaySections[0].link;
  let nearestDistance = Infinity;

  for (const { link, section } of essaySections) {
    const bounds = section.getBoundingClientRect();
    const distance = Math.abs(bounds.top + bounds.height / 2 - viewportMidpoint);
    if (distance < nearestDistance) {
      nearestLink = link;
      nearestDistance = distance;
    }
  }

  if (nearestLink === currentSectionLink) return;
  currentSectionLink?.removeAttribute('aria-current');
  nearestLink.setAttribute('aria-current', 'location');
  currentSectionLink = nearestLink;
}

function scheduleReadingUpdate() {
  if (scheduled) return;
  scheduled = true;
  requestAnimationFrame(updateCurrentSection);
}

function refreshThesisLayout() {
  if (desktopContents.matches) {
    const layoutPadding = parseFloat(getComputedStyle(essayLayout).paddingBlockStart);
    const naturalTop = essayLayout.getBoundingClientRect().top + window.scrollY + layoutPadding;
    const viewportHeight = window.innerHeight;
    const panelHeight = contents.getBoundingClientRect().height;
    const gap = 24;
    const minimumTop = essayHeader.offsetHeight + gap;
    const pinnedTop = Math.max(minimumTop, (viewportHeight - panelHeight) / 2);
    const latestVisibleTop = Math.max(minimumTop, viewportHeight - panelHeight - gap);

    contentsRail.style.setProperty('--contents-top', `${pinnedTop}px`);
    contentsRail.style.setProperty('--contents-start-shift', `${Math.min(0, latestVisibleTop - naturalTop)}px`);
    // Leave the same gap above the footer as below the pinned panel.
    contentsRail.style.setProperty('--contents-bottom-gap', `${Math.max(0, viewportHeight - pinnedTop - panelHeight)}px`);
  }
  scheduleReadingUpdate();
}

window.addEventListener('scroll', scheduleReadingUpdate, { passive: true });
window.addEventListener('resize', refreshThesisLayout);
window.addEventListener('hashchange', scheduleReadingUpdate);
window.addEventListener('pageshow', refreshThesisLayout);
document.fonts?.ready.then(refreshThesisLayout);
refreshThesisLayout();
