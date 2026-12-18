import * as THREE from '../vendor/three.module.min.js';
import { buildVerticalRootSystem } from './verticalRoot.js?v=1';
import { VERTICAL_SECTIONS } from './verticalTypes.js';
import { createBarkTextures, createLeafTextures, createPaperTexture } from './textures.js';

// The supplied vertical tree is a chapter selector, using the horizontal
// gallery's autumn textures, lights and forest destination.
export function createVerticalGallery(container, reducedMotion) {
  const canvas = container.querySelector('canvas');
  const links = [...container.querySelectorAll('[data-part]')];
  const status = container.querySelector('[role="status"]');
  const raycaster = new THREE.Raycaster();
  raycaster.layers.set(1);
  const pointer = new THREE.Vector2();
  const projectedCorner = new THREE.Vector3();
  let renderer, scene, camera, tree;
  let active = false, ready = false, failed = false, hovered = null;
  let frame = 0, lastFrame = 0, started = 0, pointerDown = null;

  function goToPart(id) {
    if (active) window.dispatchEvent(new CustomEvent('forest-part', { detail: id }));
  }
  links.forEach(link => {
    link.addEventListener('click', () => goToPart(link.dataset.part));
    link.addEventListener('focus', () => { hovered = link.dataset.part; drawOnce(); });
    link.addEventListener('blur', () => { hovered = null; drawOnce(); });
    link.addEventListener('pointerenter', () => { hovered = link.dataset.part; drawOnce(); });
    link.addEventListener('pointerleave', () => { hovered = null; drawOnce(); });
  });
  container.addEventListener('keydown', event => {
    if (!active || event.altKey || event.ctrlKey || event.metaKey) return;
    const index = Number(event.key) - 2;
    if (/^[2-4]$/.test(event.key)) {
      event.preventDefault();
      event.stopPropagation();
      goToPart(VERTICAL_SECTIONS[index].id);
    }
  });

  function pick(event) {
    if (!ready || !active) return null;
    const rect = canvas.getBoundingClientRect();
    pointer.set((event.clientX - rect.left) / rect.width * 2 - 1, 1 - (event.clientY - rect.top) / rect.height * 2);
    scene.updateMatrixWorld(true);
    raycaster.setFromCamera(pointer, camera);
    return raycaster.intersectObjects(tree.hitMeshes, false)[0]?.object.userData.verticalSectionId ?? null;
  }
  canvas.addEventListener('pointermove', event => {
    const id = pick(event);
    if (id !== hovered) {
      hovered = id;
      canvas.style.cursor = id ? 'pointer' : 'default';
      if (id && !reducedMotion) tree.nudgeSection(id, -0.08, 0.03, 0.06);
      drawOnce();
    }
  });
  canvas.addEventListener('pointerleave', () => { hovered = null; drawOnce(); });
  canvas.addEventListener('pointerdown', event => { pointerDown = [event.clientX, event.clientY]; });
  canvas.addEventListener('pointercancel', () => { pointerDown = null; });
  canvas.addEventListener('click', event => {
    if (!pointerDown || Math.hypot(event.clientX - pointerDown[0], event.clientY - pointerDown[1]) > 10) return;
    pointerDown = null;
    const id = pick(event);
    if (id) goToPart(id);
  });

  async function printSheets(anisotropy) {
    await Promise.all([
      document.fonts.load('400 28px "Be Vietnam Pro"'),
      document.fonts.load('600 72px "Be Vietnam Pro"'),
    ]);
    tree.sections.forEach(unit => {
      const sheet = document.createElement('canvas');
      sheet.width = 1024; sheet.height = 1360;
      const ctx = sheet.getContext('2d');
      ctx.fillStyle = '#eadcb8'; ctx.fillRect(0, 0, 1024, 1360);
      ctx.textBaseline = 'top';
      ctx.fillStyle = '#80613c'; ctx.font = '400 30px "Be Vietnam Pro", Arial';
      ctx.fillText(`PHẦN ${unit.spec.indexLabel}`, 40, 54);
      ctx.fillStyle = '#c4ac7b'; ctx.fillRect(40, 120, 944, 2);
      ctx.fillStyle = '#b18a4d'; ctx.font = '400 250px "Be Vietnam Pro", Arial';
      ctx.fillText(unit.spec.indexLabel, 28, 200);
      ctx.fillStyle = '#36291c'; ctx.font = '600 72px "Be Vietnam Pro", Arial';
      let line = '', y = 594;
      for (const word of unit.spec.title.split(' ')) {
        const next = line ? `${line} ${word}` : word;
        if (ctx.measureText(next).width > 944 && line) {
          ctx.fillText(line, 40, y); line = word; y += 104;
        } else line = next;
      }
      ctx.fillText(line, 40, y);
      ctx.fillStyle = '#80613c'; ctx.fillRect(40, 1210, 944, 2);
      ctx.font = '400 28px "Be Vietnam Pro", Arial';
      ctx.fillText('Khám phá phần này', 40, 1250);
      ctx.font = '400 40px Arial'; ctx.fillText('↗', 936, 1240);
      const texture = new THREE.CanvasTexture(sheet);
      texture.colorSpace = THREE.SRGBColorSpace;
      texture.anisotropy = anisotropy;
      unit.artMaterial.map = texture;
      unit.artMaterial.toneMapped = false;
      unit.artMaterial.needsUpdate = true;
      unit.cardGroup.visible = true;
    });
    ready = true;
    container.classList.add('is-ready');
    status.textContent = '';
    drawOnce();
  }

  function initialize() {
    if (renderer || failed) return;
    try {
      renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true, powerPreference: 'low-power' });
      renderer.setClearColor(0, 0);
      renderer.setPixelRatio(Math.min(devicePixelRatio, 1.5));
      renderer.outputColorSpace = THREE.SRGBColorSpace;
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      renderer.toneMappingExposure = 1.15;
      scene = new THREE.Scene();
      camera = new THREE.PerspectiveCamera(42, 1, 0.1, 60);
      scene.add(new THREE.HemisphereLight('#ffe0a1', '#684025', 2.2));
      const sun = new THREE.DirectionalLight('#ffd297', 3.1);
      sun.position.set(-2, 5, 6); scene.add(sun);
      const rim = new THREE.DirectionalLight('#edac55', 1.3);
      rim.position.set(3, 2, -3); scene.add(rim);
      const anisotropy = Math.min(4, renderer.capabilities.getMaxAnisotropy());
      tree = buildVerticalRootSystem(createBarkTextures(anisotropy), createLeafTextures(anisotropy), createPaperTexture(anisotropy), anisotropy);
      tree.sections.forEach(unit => { unit.cardGroup.visible = false; });
      scene.add(tree.group);
      resize();
      printSheets(anisotropy).catch(showFallback);
    } catch (error) { showFallback(error); }
  }
  function showFallback(error) {
    failed = true;
    cancelAnimationFrame(frame);
    canvas.hidden = true;
    container.classList.add('has-fallback');
    status.textContent = 'Chọn phần để tiếp tục';
    console.error('Vertical chapter gallery:', error);
  }
  function resize() {
    if (!renderer || !camera) return;
    const width = container.clientWidth, height = container.clientHeight;
    if (!width || !height) return;
    camera.aspect = width / height;
    const mobile = width < 768;
    const distance = Math.max(6.5, 5.4 / (2 * Math.tan(THREE.MathUtils.degToRad(21)) * camera.aspect * 0.86));
    camera.position.set(mobile ? 0 : -1.65, mobile ? 0.6 : 0, distance);
    camera.lookAt(camera.position.x, camera.position.y, 0);
    camera.updateProjectionMatrix();
    renderer.setSize(width, height, false);
    drawOnce();
  }
  function render(now) {
    if (!active || !tree || failed) return;
    const elapsed = reducedMotion ? 0 : (now - started) / 1000;
    const dt = lastFrame ? Math.min((now - lastFrame) / 1000, 0.05) : 1 / 60;
    lastFrame = now;
    tree.group.rotation.z = reducedMotion ? 0 : Math.sin(elapsed * 0.42) * 0.004;
    tree.update(dt, elapsed, reducedMotion ? 0 : 0.75, hovered, null);
    scene.updateMatrixWorld(true);
    camera.updateMatrixWorld(true);
    // Real buttons track the projected sheets for keyboard, touch and pointer
    // input. Their labels remain available to assistive technology.
    if (ready) tree.sections.forEach((unit, index) => {
      const { width, height } = unit.hitMesh.geometry.parameters;
      let left = Infinity, top = Infinity, right = -Infinity, bottom = -Infinity;
      for (const x of [-0.5, 0.5]) for (const y of [-0.5, 0.5]) {
        projectedCorner.set(x * width, y * height, 0.05);
        unit.hitMesh.localToWorld(projectedCorner).project(camera);
        const px = (projectedCorner.x + 1) * container.clientWidth / 2;
        const py = (1 - projectedCorner.y) * container.clientHeight / 2;
        left = Math.min(left, px); right = Math.max(right, px);
        top = Math.min(top, py); bottom = Math.max(bottom, py);
      }
      Object.assign(links[index].style, { left: `${left}px`, top: `${top}px`, width: `${right - left}px`, height: `${bottom - top}px` });
    });
    renderer.render(scene, camera);
    if (!reducedMotion) frame = requestAnimationFrame(render);
  }
  function drawOnce() {
    if (active && reducedMotion && tree && !failed) render(performance.now());
  }
  new ResizeObserver(resize).observe(container);
  return {
    setActive(value) {
      active = value;
      container.classList.toggle('is-on', value);
      container.setAttribute('aria-hidden', String(!value));
      container.inert = !value;
      cancelAnimationFrame(frame);
      hovered = null;
      if (!value) return;
      initialize();
      started = performance.now(); lastFrame = 0;
      resize();
      render(started);
    },
  };
}
