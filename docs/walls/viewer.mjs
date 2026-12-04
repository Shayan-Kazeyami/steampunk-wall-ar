import {enableScopedOrbit, openScopedPreview, scopedPreviewUrl} from './scoped-preview.mjs';

const walls = new Map(Array.from(document.querySelectorAll('.wall-navigation [data-wall]'), link => [link.dataset.wall, link]));
const viewport = document.querySelector('#viewport');
const studio = document.querySelector('.studio');
const title = document.querySelector('#wall-title');
const status = document.querySelector('#viewer-status');
const hint = document.querySelector('#interaction-hint');
const resetButton = document.querySelector('#reset-view');
const arLink = document.querySelector('#open-ar');
const fullScreen = document.querySelector('#full-screen');
const siteRoot = new URL('.', document.baseURI);
let current;

function activeWall() {
  const requested = new URL(location.href).searchParams.get('wall');
  return walls.has(requested) ? requested : 'house';
}

function statusText(state, message) {
  status.dataset.state = state;
  status.textContent = message;
  status.hidden = state === 'ready';
  studio.setAttribute('aria-busy', String(state === 'loading'));
}

function setArLink(link) {
  arLink.removeAttribute('href');
  arLink.hidden = true;
  if (!link.dataset.ar) return;
  const destination = new URL(link.dataset.ar, siteRoot);
  if (destination.protocol !== 'https:' || destination.origin !== siteRoot.origin) return;
  arLink.href = destination.href;
  arLink.textContent = link.dataset.arLabel || 'Open AR';
  arLink.hidden = false;
}

function resetScoped(ready) {
  const rig = ready.doc.getElementById('main-camera').object3D;
  const camera = ready.scene.camera;
  const initial = {position: rig.position.clone(), rotation: rig.quaternion.clone(), camera: camera.quaternion.clone()};
  return () => {
    rig.position.copy(initial.position);
    rig.quaternion.copy(initial.rotation);
    camera.quaternion.copy(initial.camera);
    rig.updateMatrixWorld(true);
  };
}

function fitGarageLeft(frame) {
  // The verified saved-angle renderer uses a 4:3 canvas and a separate angle menu.
  const fit = () => {
    const width = Math.min(viewport.clientWidth, Math.max(1, (viewport.clientHeight - 54) * 4 / 3));
    frame.style.width = Math.floor(width) + 'px';
  };
  const observer = new ResizeObserver(fit);
  observer.observe(viewport);
  fit();
  return () => observer.disconnect();
}

async function openGaragePreview(view) {
  const deadline = Date.now() + 60_000;
  while (Date.now() < deadline) {
    view.controller.signal.throwIfAborted();
    const owned = view.frame.contentWindow;
    if (owned?.location.pathname === new URL(view.frame.src).pathname) {
      const doc = owned.document;
      if (view.wall === 'garage-left') {
        if (owned.__garageLeftV10PreviewError) throw new Error(owned.__garageLeftV10PreviewError);
        const preview = owned.__garageLeftV10Preview;
        const rendered = preview?.snapshot().lastFrame;
        const canvas = doc.querySelector('a-scene canvas');
        if (rendered?.calls > 0 && canvas?.width > 0) {
          const heading = doc.querySelector('header h1');
          if (heading) heading.hidden = true;
          return {hint: 'Choose a viewing angle', reset: () => preview.setView('front'), canvas};
        }
      } else {
        const panel = doc.getElementById('model-controls');
        const canvas = doc.querySelector('#garage-viewport canvas');
        if (panel && !panel.disabled && canvas?.width > 0) {
          const heading = doc.querySelector('.debug-header');
          if (heading) heading.hidden = true;
          return {hint: 'Drag to orbit · Scroll to zoom', reset: () => doc.getElementById('reset-view')?.click(), canvas};
        }
        const message = doc.getElementById('preview-status')?.textContent;
        if (message && /unavailable|failed|could not/i.test(message)) throw new Error(message);
      }
    }
    await new Promise(resolve => setTimeout(resolve, 45));
  }
  throw new Error('The 3D model took too long to load. Select the wall to try again.');
}

async function selectWall(wall, writeHistory) {
  const link = walls.get(wall);
  if (!link || current?.wall === wall && status.dataset.state !== 'error') return;
  current?.controller.abort();
  current?.cleanup?.();
  current?.frame.remove();

  if (writeHistory) history.pushState(null, '', link.href);
  for (const [id, item] of walls) {
    if (id === wall) item.setAttribute('aria-current', 'page');
    else item.removeAttribute('aria-current');
  }
  const name = link.textContent;
  title.textContent = name;
  setArLink(link);
  hint.hidden = true;
  resetButton.hidden = true;
  statusText('loading', 'Loading ' + name + '…');

  const frame = document.createElement('iframe');
  frame.className = 'wall-frame';
  frame.dataset.wall = wall;
  viewport.dataset.wall = wall;
  frame.title = name + ' 3D model';
  frame.allow = "camera 'none'; microphone 'none'; xr-spatial-tracking 'none'";
  frame.referrerPolicy = 'same-origin';
  const garage = wall.startsWith('garage-');
  const frameUrl = new URL(link.dataset.preview || scopedPreviewUrl(siteRoot, wall), siteRoot);
  if (frameUrl.origin !== siteRoot.origin) {
    statusText('error', 'This wall is unavailable on this site.');
    return;
  }
  frame.src = frameUrl.href;
  const view = {wall, frame, controller: new AbortController()};
  current = view;
  viewport.prepend(frame);
  if (wall === 'garage-left') view.cleanup = fitGarageLeft(frame);

  try {
    let ready;
    if (garage) {
      ready = await openGaragePreview(view);
    } else {
      const app = await openScopedPreview(frame, {siteRoot, wall, signal: view.controller.signal});
      view.cleanup = enableScopedOrbit(app);
      ready = {hint: 'Drag to orbit · Scroll to zoom', reset: resetScoped(app), canvas: app.canvas};
    }
    if (current !== view) return;
    view.reset = ready.reset;
    view.canvas = ready.canvas;
    hint.textContent = ready.hint;
    hint.hidden = false;
    resetButton.hidden = false;
    statusText('ready', name + ' ready');
  } catch (error) {
    if (current === view && !view.controller.signal.aborted) statusText('error', error.message);
  }
}

for (const [wall, link] of walls) link.addEventListener('click', event => {
  if (event.button || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
  event.preventDefault();
  selectWall(wall, true);
});
addEventListener('popstate', () => selectWall(activeWall(), false));
resetButton.addEventListener('click', () => current?.reset?.());
fullScreen.hidden = !document.fullscreenEnabled;
fullScreen.addEventListener('click', async () => {
  try {
    if (document.fullscreenElement) await document.exitFullscreen();
    else await studio.requestFullscreen();
  } catch {
    // The browser may block fullscreen in an embedded surface.
  }
});
addEventListener('fullscreenchange', () => { fullScreen.textContent = document.fullscreenElement ? 'Exit full screen' : 'Full screen'; });
window.__sixWallViewer = () => ({wall: current?.wall, state: status.dataset.state, canvas: Boolean(current?.canvas)});
selectWall(activeWall(), false);
