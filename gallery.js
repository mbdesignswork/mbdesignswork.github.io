// Keep the posters and descriptions usable without WebGL. Import the viewer only
// near the gallery, then reuse one canvas as people move between designs.
const stage = document.querySelector('.stage');
const viewport = stage.querySelector('.viewport');
const inspection = document.querySelector('#inspection');
const poster = document.querySelector('#poster');
const statusText = viewport.querySelector('.viewer-status');
const angles = viewport.querySelector('.views');
const expand = viewport.querySelector('.expand');
const choices = Array.from(document.querySelectorAll('.picker a'));
const captions = Array.from(stage.querySelectorAll('.model-notes'));
let selected;
let model;
let started = false;

function showPoster(message) {
  poster.hidden = false;
  angles.hidden = expand.hidden = true;
  statusText.textContent = message;
  if (model) model.hidden = true;
}

function setAngle(button) {
  const orbit = button.dataset.view;
  const closeUp = selected.hash === '#interface-model' && ['0deg 0deg', '180deg 180deg'].includes(orbit);
  const compact = model.clientWidth < model.clientHeight * 1.2;
  const distance = closeUp && !compact ? ' 85%' : ' 108%';
  model.cameraOrbit = orbit ? orbit + distance : selected.dataset.orbit;
  model.cameraTarget = 'auto auto auto';
  model.fieldOfView = '28deg';
  for (const angle of angles.children) {
    angle.setAttribute('aria-pressed', String(angle === button));
  }
}

function showModel() {
  if (!model) return;
  const { src, exposure, orbit } = selected.dataset;
  if (model.src === src && model.loaded) return;
  statusText.textContent = 'Loading 3D model…';
  poster.hidden = false;
  angles.hidden = true;
  model.hidden = false;
  model.alt = poster.alt;
  model.exposure = Number(exposure);
  model.cameraOrbit = orbit;
  model.src = src;
}

function selectModel(link) {
  if (link === selected) return;
  selected?.removeAttribute('aria-current');
  selected = link;
  link.setAttribute('aria-current', 'true');
  const active = captions.find(caption => caption.dataset.caption === link.hash.slice(1));
  for (const caption of captions) caption.hidden = caption !== active;
  poster.src = link.querySelector('img').src;
  poster.alt = active.querySelector('h3').textContent;
  showModel();
}

async function startGallery() {
  if (started) return;
  started = true;
  try {
    await import('/assets/vendor/model-viewer-4.4.0.min.js');
    model = document.createElement('model-viewer');
    model.setAttribute('camera-controls', '');
    model.setAttribute('touch-action', 'pan-y');
    model.setAttribute('loading', 'eager');
    model.setAttribute('interaction-prompt', 'none');
    model.setAttribute('tone-mapping', 'neutral');
    model.setAttribute('environment-image', 'neutral');
    model.setAttribute('shadow-intensity', '0.5');
    model.setAttribute('shadow-softness', '0.85');
    model.setAttribute('min-camera-orbit', 'auto auto 25%');
    model.setAttribute('min-field-of-view', '7deg');
    model.setAttribute('max-field-of-view', '60deg');
    model.addEventListener('load', async () => {
      if (model.src !== selected.dataset.src) return;
      setAngle(angles.firstElementChild);
      await model.updateComplete;
      model.jumpCameraToGoal();
      angles.hidden = expand.hidden = false;
      poster.hidden = true;
      statusText.textContent = 'Drag to rotate · Pinch or scroll to zoom';
    });
    model.addEventListener('camera-change', event => {
      if (event.detail.source === 'user-interaction') {
        for (const angle of angles.children) angle.setAttribute('aria-pressed', 'false');
      }
    });
    model.addEventListener('error', () => {
      if (inspection.open) inspection.close();
      showPoster('3D unavailable · Showing a still preview');
    });
    viewport.prepend(model);
    showModel();
  } catch {
    showPoster('3D unavailable · Showing a still preview');
  }
}

function followHash() {
  const match = choices.find(link => link.hash === location.hash);
  if (!selected || match) selectModel(match || choices[0]);
  if (match) {
    document.querySelector('.showcase').scrollIntoView({ block: 'start' });
    startGallery();
  }
}

choices.forEach((link, index) => {
  link.addEventListener('click', event => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    history.replaceState(null, '', link.hash);
    selectModel(link);
    startGallery();
    const rect = viewport.getBoundingClientRect();
    if (rect.top < document.querySelector('.site-header').offsetHeight || rect.bottom > innerHeight) {
      viewport.scrollIntoView({ block: 'center' });
    }
  });
  link.addEventListener('keydown', event => {
    const step = {ArrowLeft: -1, ArrowUp: -1, ArrowRight: 1, ArrowDown: 1}[event.key];
    if (!step) return;
    event.preventDefault();
    const next = choices[(index + choices.length + step) % choices.length];
    next.focus({preventScroll: true});
    next.click();
  });
});

angles.addEventListener('click', event => {
  if (event.target.matches('button')) setAngle(event.target);
});

expand.addEventListener('click', () => {
  if (inspection.open) {
    inspection.close();
    return;
  }
  inspection.append(viewport);
  inspection.showModal();
  expand.setAttribute('aria-label', 'Close expanded model');
  expand.focus();
});
inspection.addEventListener('close', () => {
  stage.prepend(viewport);
  expand.setAttribute('aria-label', 'Expand model');
  expand.focus({preventScroll: true});
});
inspection.addEventListener('click', event => {
  if (event.target === inspection) inspection.close();
});

window.addEventListener('hashchange', followHash);
followHash();
if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver(entries => {
    if (entries.some(entry => entry.isIntersecting)) {
      observer.disconnect();
      startGallery();
    }
  }, {rootMargin: '180px'});
  observer.observe(stage);
} else {
  startGallery();
}
