const header = document.querySelector('header');
const menu = document.querySelector('.menu');
const nav = document.querySelector('nav');
const home = document.querySelector('#home');
const stage = document.querySelector('.stage');
const canvas = document.querySelector('#film');
const copies = Array.from(document.querySelectorAll('.copy'));
const steps = Array.from(document.querySelectorAll('.ticks button'));
const chapter = document.querySelector('.chapter');
const number = document.querySelector('.index');
const small = matchMedia('(max-width: 800px), (max-aspect-ratio: 1/1)');
const still = matchMedia('(prefers-reduced-motion: reduce), (max-height: 569px), (pointer: coarse)');
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
const links = Array.from(nav.querySelectorAll('a'));
const sections = links.map(link => document.querySelector(link.hash));
const projects = Array.from(document.querySelectorAll('.project'));
let activeSection;

function showPortfolio(top) {
  const height = window.innerHeight;
  const bottom = top + height >= document.documentElement.scrollHeight - 2;
  const marker = top + header.offsetHeight + Math.min(140, height * .2);
  let active = -1;
  sections.forEach((section, i) => {
    if (bottom || section.offsetTop <= marker) active = i;
  });
  if (active !== activeSection) {
    activeSection = active;
    links.forEach((link, i) => {
      if (i === active) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    });
  }
  if (reduced.matches) return;
  // Derive each layer from scroll position so reversing direction has no lag.
  const bounds = projects.map(project => project.getBoundingClientRect());
  bounds.forEach(({top, bottom, height: size}, i) => {
    if (top > height || bottom < 0) return;
    const y = (top + size / 2 - height / 2) / ((height + size) / 2);
    const edge = Math.max(0, (Math.abs(y) - .56) / .44);
    const preview = projects[i].querySelector('.preview');
    const travel = small.matches ? 6 : 16;
    preview.style.setProperty('--drift', (y * travel).toFixed(2) + 'px');
    preview.style.transform = 'scale(' + (1 - .065 * edge).toFixed(4) + ')';
    preview.style.opacity = (1 - .48 * edge).toFixed(3);
  });
}

function toggleMenu(open) {
  header.classList.toggle('open', open);
  menu.setAttribute('aria-expanded', String(open));
}
menu.addEventListener('click', () => {
  const open = !header.classList.contains('open');
  toggleMenu(open);
  if (open) nav.querySelector('a').focus();
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && header.classList.contains('open')) {
    toggleMenu(false);
    menu.focus();
  }
});
document.addEventListener('click', event => {
  if (!menu.contains(event.target)) toggleMenu(false);
});
header.addEventListener('focusout', event => {
  if (!header.contains(event.relatedTarget)) toggleMenu(false);
});

const film = typeof createRenderer === 'function' && canvas.getContext('2d') ? createRenderer(canvas) : null;
let motion, range, frame, previous=-1;
function render() {
  frame = 0;
  const top = Math.max(0, window.scrollY);
  header.classList.toggle('solid',top > range + 10);
  showPortfolio(top);
  const t = motion ? Math.min(3, 3 * top / range) : 0;
  if (t === previous) return;
  previous = t;
  const current = Math.round(t);
  const opacity = Math.max(0,Math.min(1,(.5-Math.abs(t-current))*3.6));
  copies.forEach((copy,i) => {
    copy.hidden = current !== i;
    copy.inert = current !== i || opacity < .3;
    copy.style.opacity = opacity;
  });
  steps.forEach((step,i) => {
    if (i === current) step.setAttribute('aria-current','step');
    else step.removeAttribute('aria-current');
  });
  chapter.textContent = steps[current].getAttribute('aria-label');
  number.textContent = '0'+(current+1);
  if (film) film.draw(t);
}
function layout() {
  motion = film && !small.matches && !still.matches;
  document.body.classList.toggle('enhanced', Boolean(motion));
  range = home.offsetHeight - stage.offsetHeight;
  if (reduced.matches) {
    projects.forEach(project => project.querySelector('.preview').removeAttribute('style'));
  }
  if (film) film.resize(small.matches);
  previous = -1;
  render();
}
steps.forEach((step,i) => {
  step.addEventListener('click', () => window.scrollTo(0,range*i/3));
});
window.addEventListener('scroll', () => {
  if (!frame) frame = requestAnimationFrame(render);
}, {passive:true});
window.addEventListener('resize',layout);
still.addEventListener('change',layout);
reduced.addEventListener('change',layout);
small.addEventListener('change', () => {toggleMenu(false);layout()});
layout();

// The book gallery and its enlarged view share the same slide position.
const viewer = document.querySelector('dialog');
const viewerTitle = document.querySelector('#viewer-title');
const media = viewer.querySelector('.viewer-media');
const switchView = viewer.querySelector('.switch');
const gallery = document.querySelector('.gallery');
const slide = gallery.querySelector('.slide');
const screens = Array.from(slide.querySelectorAll('img'));
const controls = gallery.querySelector('.slide-controls');
controls.hidden = false;
const largeControls = controls.cloneNode(true);
viewer.append(largeControls);
let currentSlide = 0;
let webShots, webIndex;

function showImage(source) {
  const image = new Image();
  image.alt = source.alt;
  image.src = source.src;
  media.replaceChildren(image);
}

function selectSlide(index, direction = 1) {
  currentSlide = (index + screens.length) % screens.length;
  const selected = screens[currentSlide];
  const entry = direction > 0 ? '18px' : '-18px';
  gallery.style.setProperty('--entry', entry);
  screens.forEach((image,i) => { image.hidden = i !== currentSlide; });
  slide.href = selected.src;
  slide.setAttribute('aria-label', 'Enlarge ' + selected.dataset.view + ' screenshot');
  for (const bar of [controls, largeControls]) {
    bar.querySelector('.slide-name').textContent = selected.dataset.view;
    bar.querySelector('.slide-count').textContent = (currentSlide + 1) + ' / ' + screens.length;
  }
  if (viewer.open && viewer.classList.contains('app-view')) {
    viewer.style.setProperty('--entry', entry);
    showImage(selected);
  }
}

function browse(step) {
  selectSlide(currentSlide + step, step);
}

for (const bar of [controls, largeControls]) {
  bar.querySelectorAll('button').forEach(button => {
    button.addEventListener('click', () => browse(Number(button.dataset.step)));
  });
}
for (const container of [gallery, viewer]) {
  container.addEventListener('keydown', event => {
    if (container === viewer && !viewer.classList.contains('app-view')) return;
    if (event.altKey || event.ctrlKey || event.metaKey) return;
    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
    event.preventDefault();
    browse(event.key === 'ArrowLeft' ? -1 : 1);
  });
}

// Keep vertical scrolling and pinch zoom native. A swipe must not open the dialog.
for (const surface of [slide, media]) {
  let start, swiped = false;
  surface.addEventListener('pointerdown', event => {
    swiped = false;
    if (surface === media && !viewer.classList.contains('app-view')) return;
    start = event.isPrimary && event.pointerType !== 'mouse' ? event : null;
  });
  surface.addEventListener('pointercancel', () => { start = null; });
  surface.addEventListener('pointerup', event => {
    if (!start || event.pointerId !== start.pointerId) return;
    const dx = event.clientX - start.clientX;
    const dy = event.clientY - start.clientY;
    start = null;
    if (Math.abs(dx) > Math.max(38, Math.abs(dy) * 1.4)) {
      swiped = true;
      browse(dx < 0 ? 1 : -1);
    }
  });
  surface.addEventListener('click', event => {
    if (swiped && event.detail) event.preventDefault();
    swiped = false;
  });
}
selectSlide(0);

function showWebShot(index) {
  webIndex = index;
  showImage(webShots[index]);
  switchView.textContent = index ? 'Desktop view' : 'Mobile view';
}

if (viewer.showModal) {
  projects.forEach(project => {
    const preview = project.querySelector('a.preview, a.slide');
    preview.setAttribute('aria-haspopup', 'dialog');
    preview.addEventListener('click', event => {
      if (event.defaultPrevented || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      viewerTitle.textContent = project.querySelector('h3').textContent;
      viewer.classList.toggle('app-view', preview === slide);
      switchView.hidden = preview === slide;
      if (preview === slide) {
        showImage(screens[currentSlide]);
      } else {
        webShots = preview.querySelectorAll('img');
        showWebShot(small.matches ? 1 : 0);
      }
      viewer.showModal();
    });
  });
  switchView.addEventListener('click', () => showWebShot(1 - webIndex));
  viewer.addEventListener('click', event => {
    if (event.target === viewer) viewer.close();
  });
}
