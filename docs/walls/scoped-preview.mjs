const WALLS = Object.freeze({ house:'house-number', left:'left-wall', right:'right-wall', narrow:'narrow-strip' });

export function scopedPreviewUrl(siteRoot, wall) {
  if (!Object.hasOwn(WALLS, wall)) throw new Error('Unsupported scoped 3D preview.');
  return new URL(wall + '/index.html', siteRoot);
}

function elementVisible(element) {
  return Boolean(element && !element.hidden && !element.disabled &&
    !element.closest('[hidden]') && element.getClientRects().length);
}

function sceneVisible(model, scene) {
  let current = model;
  while (current?.visible) {
    if (current === scene) return true;
    current = current.parent;
  }
  return false;
}

async function waitFor(frame, signal, stopAt, read) {
  while (performance.now() < stopAt) {
    signal?.throwIfAborted();
    if (!frame.isConnected) throw new Error('The selected wall frame was removed.');
    const result = read();
    if (result) return result;
    await new Promise(resolve => setTimeout(resolve, 45));
  }
  throw new Error('The 3D preview timed out while loading.');
}

/** Use a mounted, same-origin iframe at the exact packaged wall path. */
export async function openScopedPreview(frame, {siteRoot = new URL('.', location.href), wall, signal, timeoutMs = 90_000, hideControls = true} = {}) {
  const expected = scopedPreviewUrl(siteRoot, wall);
  const address = new URL(frame.src, location.href);
  if (expected.origin !== location.origin || address.href !== expected.href) {
    throw new Error('This wall must use its exact same-origin preview URL.');
  }
  const stopAt = performance.now() + timeoutMs;
  function inspect() {
    const owned = frame.contentWindow;
    if (!owned || owned.location.href === 'about:blank') return null;
    if (owned.location.origin !== address.origin || owned.location.pathname !== address.pathname) {
      throw new Error('The wall frame navigated away from its packaged preview.');
    }
    const doc = owned.document;
    const ui = doc.querySelector('#ui .steampunk-ui[data-state]');
    if (ui?.dataset.state === 'error') {
      const status = ui.querySelector('[role="status"]')?.textContent?.trim();
      throw new Error(status || 'The wall failed to load.');
    }
    const scene = doc.querySelector('a-scene[steampunk-coordinator]');
    if (scene?.hasAttribute('xrweb')) throw new Error('The preview unexpectedly entered camera mode.');
    return {owned,doc,ui,scene};
  }
  await waitFor(frame, signal, stopAt, () => {
    const entry = inspect();
    if (!entry?.scene?.hasLoaded || !entry.ui) return null;
    if (entry.ui.dataset.state === 'preview') return true;
    const preview = entry.ui.querySelector('button[data-control="preview"]');
    if (entry.ui.dataset.state === 'landing' && elementVisible(preview)) {
      preview.click();
      return true;
    }
    return null;
  });
  const ready = await waitFor(frame, signal, stopAt, () => {
    const entry = inspect();
    if (!entry || entry.ui?.dataset.state !== 'preview') return null;
    const diagnostics = entry.owned.__steampunkDiagnostics;
    const scene = entry.scene;
    const model = scene?.object3D?.getObjectByName('PrivateSourceWall');
    const canvas = scene?.renderer?.domElement;
    return diagnostics?.mode === 'preview' && diagnostics.assetsState === 'ready' &&
      diagnostics.activeWall === WALLS[wall] && scene.camera && canvas &&
      canvas.width > 0 && canvas.height > 0 && sceneVisible(model, scene.object3D)
      ? {...entry,model,canvas} : null;
  });
  if (hideControls) {
    const container = ready.doc.getElementById('ui');
    container.hidden = true;
    container.inert = true;
  }
  return ready;
}

/** Optional pointer orbit around a preview's bounds, on its existing camera rig. */
export function enableScopedOrbit({owned,doc,scene,model,canvas}) {
  const THREE = owned.AFRAME?.THREE;
  const rig = doc.getElementById('main-camera')?.object3D;
  if (!THREE || !rig?.parent || !canvas) throw new Error('Preview camera is unavailable.');
  const bounds = new THREE.Box3().setFromObject(model);
  if (bounds.isEmpty()) throw new Error('Preview bounds are unavailable.');
  const center = bounds.getCenter(new THREE.Vector3());
  const originalDistance = rig.getWorldPosition(new THREE.Vector3()).distanceTo(center);
  const current = new THREE.Vector3();
  const spherical = new THREE.Spherical();
  let pointer = null;
  const previousTouchAction = canvas.style.touchAction;
  canvas.style.touchAction = 'none';

  function moveCamera(yaw,pitch,zoom) {
    spherical.setFromVector3(rig.getWorldPosition(current).sub(center));
    spherical.theta += yaw;
    spherical.phi = Math.max(.2, Math.min(Math.PI - .2, spherical.phi + pitch));
    spherical.radius = Math.max(originalDistance * .35, Math.min(originalDistance * 4, spherical.radius * zoom));
    current.setFromSpherical(spherical).add(center);
    rig.position.copy(rig.parent.worldToLocal(current));
    scene.camera.lookAt(center);
  }

  function down(event) {
    if (!event.isPrimary || event.button !== 0) return;
    pointer = {id:event.pointerId,x:event.clientX,y:event.clientY};
    canvas.setPointerCapture(event.pointerId);
  }
  function move(event) {
    if (pointer?.id !== event.pointerId || event.buttons === 0) return;
    moveCamera((pointer.x-event.clientX)*.007,(pointer.y-event.clientY)*.007,1);
    pointer = {id:event.pointerId,x:event.clientX,y:event.clientY};
  }
  function up(event) {
    if (pointer?.id === event.pointerId) pointer = null;
  }
  function wheel(event) {
    if (!event.cancelable) return;
    event.preventDefault();
    const delta = Math.max(-100,Math.min(100,event.deltaY));
    moveCamera(0,0,Math.exp(delta*.003));
  }
  canvas.addEventListener('pointerdown',down);
  canvas.addEventListener('pointermove',move);
  canvas.addEventListener('pointerup',up);
  canvas.addEventListener('pointercancel',up);
  canvas.addEventListener('lostpointercapture',up);
  canvas.addEventListener('wheel',wheel,{passive:false});
  return () => {
    canvas.style.touchAction = previousTouchAction;
    canvas.removeEventListener('pointerdown',down);
    canvas.removeEventListener('pointermove',move);
    canvas.removeEventListener('pointerup',up);
    canvas.removeEventListener('pointercancel',up);
    canvas.removeEventListener('lostpointercapture',up);
    canvas.removeEventListener('wheel',wheel);
  };
}


