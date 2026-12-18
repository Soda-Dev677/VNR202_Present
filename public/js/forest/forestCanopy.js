import * as THREE from '../vendor/three.module.min.js';
import { buildRootSystem } from './rootGeometry.js';
import { createBarkTextures, createLeafTextures, createPaperTexture } from './textures.js';
import { buildHangingCards } from './hangingCards.js?v=4';
import { LESSONS, loadLessonArtwork } from './lessonGallery.js?v=3';

// Adapted from the user-supplied Hollowfern root gallery. Only the botanical
// geometry is reused: the presentation retains its own forest and navigation.
export function createForestCanopy(container, video, reducedMotion) {
  const canvas = container.querySelector('canvas');
  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true, powerPreference: 'low-power' });
  } catch {
    canvas.hidden = true;
    return { setActive() {} };
  }
  renderer.setClearColor(0x000000, 0);
  renderer.setPixelRatio(Math.min(devicePixelRatio, 1.5));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.15;
  const scene = new THREE.Scene();
  // Capture the actual final video frame, keeping exactly the same composition.
  // Animate foliage locally while pinning the valley and principal tree trunks.
  const snapshot = document.createElement('canvas');
  const snapshotTexture = new THREE.CanvasTexture(snapshot);
  snapshotTexture.colorSpace = THREE.SRGBColorSpace;
  snapshotTexture.minFilter = THREE.LinearFilter;
  snapshotTexture.generateMipmaps = false;
  const ambientMaterial = new THREE.ShaderMaterial({
    uniforms: {
      tFrame: { value: snapshotTexture },
      uTime: { value: 0 },
      uCameraZoom: { value: 1 },
      uCameraOffset: { value: new THREE.Vector2() },
      uStrength: { value: 0 },
      uFoliageSway: { value: 0.0075 },
      uMistDensity: { value: 1.0 },
      uImageAspect: { value: 16 / 9 },
      uViewAspect: { value: 16 / 9 },
    },
    depthTest: false, depthWrite: false, toneMapped: false,
    vertexShader: `varying vec2 vUv;
      void main() { vUv = uv; gl_Position = vec4(position.xy, 0.999, 1.0); }`,
    fragmentShader: `
      uniform sampler2D tFrame;
      uniform float uTime, uStrength, uImageAspect, uViewAspect; uniform float uFoliageSway, uMistDensity;
      uniform float uCameraZoom; uniform vec2 uCameraOffset;
      varying vec2 vUv;
      float noise(vec2 p) {
        return sin(p.x * 3.1 + sin(p.y * 2.3)) * sin(p.y * 2.7 + cos(p.x * 1.9));
      }
      void main() {
        vec2 uv = vUv;
        if (uViewAspect > uImageAspect) uv.y = (uv.y - 0.5) * uImageAspect / uViewAspect + 0.5;
        else uv.x = (uv.x - 0.5) * uViewAspect / uImageAspect + 0.5;
        uv = clamp((uv - 0.5) / uCameraZoom + 0.5 + uCameraOffset, vec2(0.001), vec2(0.999));
        vec3 original = texture2D(tFrame, uv).rgb;
        float sides = smoothstep(0.12, 0.34, abs(uv.x - 0.5));
        float crown = smoothstep(0.45, 0.78, uv.y);
        float leaves = smoothstep(0.02, 0.16, original.r - original.g) * smoothstep(0.02, 0.15, original.g - original.b);
        float trunkLock = (1.0 - exp(-pow((uv.x - 0.14) / 0.025, 2.0))) * (1.0 - exp(-pow((uv.x - 0.88) / 0.028, 2.0)));
        float mask = max(sides * 0.9, crown) * mix(0.45, 1.0, leaves) * trunkLock;
        float gust = 0.8 + 0.2 * sin(uTime * 0.55);
        vec2 wind = vec2(
          sin(uTime * 1.15 + uv.y * 19.0 + sin(uv.x * 24.0)) + 0.35 * sin(uTime * 2.1 + uv.x * 47.0),
          0.55 * sin(uTime * 0.9 + uv.x * 23.0 + uv.y * 17.0)
        );
        vec2 moved = clamp(uv + wind * mask * gust * uStrength * uFoliageSway, vec2(0.001), vec2(0.999));
        vec3 color = texture2D(tFrame, moved).rgb;
        float valley = exp(-pow((uv.x - 0.5) * 3.5, 2.0)) * (1.0 - smoothstep(0.28, 0.73, uv.y));
        // Layer broad drifting haze with thinner smoke-like ribbons in the valley.
        float haze = noise(uv * vec2(7.0, 11.0) + vec2(uTime * 0.23, -uTime * 0.07));
        float detail = noise(uv * vec2(19.0, 26.0) + vec2(uTime * 0.31, uTime * 0.045));
        float ribbon = 1.0 - abs(sin(uv.y * 24.0 + uv.x * 6.0 + haze * 1.8 - uTime * 0.32));
        float mist = smoothstep(-0.35, 0.8, haze + detail * 0.3) * 0.08 + pow(ribbon, 3.0) * 0.09;
        color = mix(color, vec3(0.95, 0.76, 0.47), mist * valley * uStrength * uMistDensity);
        gl_FragColor = vec4(color, 1.0);
        #include <colorspace_fragment>
      }`,
  });
  const ambient = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), ambientMaterial);
  ambient.frustumCulled = false;
  ambient.renderOrder = -100;
  ambient.visible = false;
  scene.add(ambient);
  const camera = new THREE.PerspectiveCamera(39.6, 16 / 9, 0.1, 60);
  camera.position.set(0, 0, 10);
  camera.lookAt(0, 0, 0);
  scene.add(new THREE.HemisphereLight('#ffe0a1', '#684025', 2.2));
  const sun = new THREE.DirectionalLight('#ffd297', 3.1);
  sun.position.set(-2, 5, 6);
  scene.add(sun);
  const rim = new THREE.DirectionalLight('#edac55', 1.3);
  rim.position.set(3, 2, -3);
  scene.add(rim);
  const anisotropy = Math.min(4, renderer.capabilities.getMaxAnisotropy());
  const roots = buildRootSystem(createBarkTextures(anisotropy), createLeafTextures(anisotropy));
  scene.add(roots.group);
  const cards = buildHangingCards(roots.anchors, createPaperTexture(anisotropy), anisotropy);
  cards.cards.forEach(card => card.cardGroup.scale.setScalar(1.25));
  roots.group.add(cards.group);
  const panel = container.querySelector('#forestInspect');
  const title = container.querySelector('#forestCardTitle');
  const summary = container.querySelector('#forestCardSummary');
  const topics = LESSONS;
  const credit = container.querySelector('#forestCardSource');
  let gallery = false;
  let artworkReady = false;
  let selected = null;
  const inspectPoint = new THREE.Vector3();
  const cameraDestination = new THREE.Vector3(0, 0, 10);
  cards.group.visible = false;
  Promise.allSettled(cards.cards.map((card, index) => loadLessonArtwork(card, topics[index], index, anisotropy))).then(results => {
    artworkReady = results.every(result => result.status === 'fulfilled');
    cards.group.visible = gallery && artworkReady;
    if (!artworkReady) console.error('Lesson photographs could not all be loaded.');
    if (active && reducedMotion) render(performance.now());
  });
  function closeInspection(restoreFocus = true) {
    selected = null;
    panel.hidden = true;
    container.classList.remove('is-inspecting');
    container.closest('.stage').classList.remove('has-forest-inspection');
    if (active && restoreFocus) canvas.focus({ preventScroll: true });
    if (active && reducedMotion) render(performance.now());
  }
  panel.querySelector('button').addEventListener('click', () => closeInspection());
  container.addEventListener('keydown', event => {
    if (event.key === 'Escape' && selected !== null) {
      event.preventDefault(); event.stopPropagation(); closeInspection();
    } else if (selected !== null && /^[1-5]$/.test(event.key)) {
      event.preventDefault(); event.stopPropagation(); openCard(Number(event.key) - 1);
    }
  });
  const raycaster = new THREE.Raycaster();
  raycaster.layers.set(1);
  const pointer = new THREE.Vector2();
  let hovered = null;
  function pick(event) {
    const rect = canvas.getBoundingClientRect();
    pointer.set((event.clientX - rect.left) / rect.width * 2 - 1, 1 - (event.clientY - rect.top) / rect.height * 2);
    scene.updateMatrixWorld(true);
    raycaster.setFromCamera(pointer, camera);
    return raycaster.intersectObjects(cards.hitMeshes, false)[0]?.object.userData.cardIndex ?? null;
  }
  function openCard(index) {
    if (!active || !gallery || !artworkReady || !container.classList.contains('is-arrived')) return;
    selected = index;
    scene.updateMatrixWorld(true);
    cards.cards[index].hitMesh.getWorldPosition(inspectPoint);
    title.textContent = topics[index].title;
    summary.textContent = topics[index].text;
    credit.href = topics[index].source;
    credit.setAttribute('aria-label', topics[index].credit);
    panel.hidden = false;
    container.classList.add('is-inspecting');
    container.closest('.stage').classList.add('has-forest-inspection');
    panel.querySelector('button').focus({ preventScroll: true });
    if (reducedMotion) render(performance.now());
  }
  canvas.addEventListener('pointermove', event => {
    if (!active || !gallery) return;
    hovered = pick(event);
    canvas.style.cursor = hovered === null ? 'default' : 'zoom-in';
  });
  canvas.addEventListener('pointerleave', () => { hovered = null; });
  let pointerDown = null;
  canvas.addEventListener('pointerdown', event => { pointerDown = [event.clientX, event.clientY]; });
  canvas.addEventListener('click', event => {
    if (!pointerDown || Math.hypot(event.clientX - pointerDown[0], event.clientY - pointerDown[1]) > 10) return;
    pointerDown = null;
    const index = pick(event);
    if (index !== null) openCard(index);
    else if (selected !== null) closeInspection();
  });
  canvas.addEventListener('keydown', event => {
    if (/^[1-5]$/.test(event.key)) { event.preventDefault(); event.stopPropagation(); openCard(Number(event.key) - 1); }
  });
  let active = false;
  let raf = 0;
  let started = 0;
  let halfHeight = 3.6;
  let lastFrame = 0;
  function render(now) {
    if (!active) return;
    const elapsed = reducedMotion ? 0 : (now - started) / 1000;
    // Fit the arch to the upper edge at every aspect ratio, leaving the valley open.
    const arrival = reducedMotion ? 1 : Math.min(1, elapsed / 1.8);
    const descent = Math.pow(1 - arrival, 3) * (halfHeight * 2 + 4);
    roots.group.position.y = halfHeight - 2.65 + descent + Math.sin(elapsed * 0.45) * 0.012;
    ambientMaterial.uniforms.uTime.value = elapsed;
    ambientMaterial.uniforms.uStrength.value = reducedMotion ? 0 : Math.min(1, elapsed / 2);
    roots.group.rotation.z = Math.sin(elapsed * 0.28) * 0.003;
    roots.updateWind(elapsed, reducedMotion ? 0 : 0.75);
    const dt = lastFrame ? Math.min((now - lastFrame) / 1000, 0.05) : 1 / 60;
    lastFrame = now;
    cards.updatePhysics(dt, elapsed, reducedMotion ? 0 : 0.9, hovered, selected);
    if (selected === null) cameraDestination.set(0, 0, 10);
    else {
      const card = cards.cards[selected];
      const cardHeight = 1.24 * card.spec.cardScale * 1.25;
      const cardWidth = 1.02 * card.spec.cardScale * 1.25;
      const tanHalfFov = Math.tan(THREE.MathUtils.degToRad(camera.fov * 0.5));
      // Fit the whole sheet, including its text, in the available viewport.
      const distance = Math.max(
        cardHeight / (2 * tanHalfFov * 0.84),
        cardWidth / (2 * tanHalfFov * camera.aspect * 0.8),
      );
      scene.updateMatrixWorld(true);
      card.hitMesh.getWorldPosition(inspectPoint);
      cameraDestination.set(
        inspectPoint.x,
        inspectPoint.y,
        inspectPoint.z + distance,
      );
    }
    camera.position.lerp(cameraDestination, reducedMotion ? 1 : 1 - Math.exp(-dt * 4.5));
    camera.lookAt(camera.position.x, camera.position.y, 0);
    ambientMaterial.uniforms.uCameraZoom.value = 10 / camera.position.z;
    ambientMaterial.uniforms.uCameraOffset.value.set(camera.position.x / 12.8, camera.position.y / (halfHeight * 2));
    renderer.render(scene, camera);
    if (!reducedMotion) raf = requestAnimationFrame(render);
  }
  function resize() {
    const width = container.clientWidth, height = container.clientHeight;
    if (!width || !height) return;
    halfHeight = 6.4 * height / width;
    ambientMaterial.uniforms.uViewAspect.value = width / height;
    camera.aspect = width / height;
    camera.fov = THREE.MathUtils.radToDeg(2 * Math.atan(halfHeight / 10));
    camera.updateProjectionMatrix();
    renderer.setSize(width, height, false);
    if (active && reducedMotion) render(performance.now());
  }
  new ResizeObserver(resize).observe(container);
  resize();
  return {
    setActive(value, showGallery = false) {
      active = value;
      gallery = showGallery;
      roots.group.visible = gallery;
      cards.group.visible = gallery && artworkReady;
      canvas.tabIndex = value && gallery ? 0 : -1;
      closeInspection(false);
      camera.position.set(0, 0, 10);
      cancelAnimationFrame(raf);
      if (!value) return;
      if (video.readyState >= 2 && video.videoWidth) {
        snapshot.width = video.videoWidth;
        snapshot.height = video.videoHeight;
        snapshot.getContext('2d').drawImage(video, 0, 0);
        snapshotTexture.needsUpdate = true;
        ambientMaterial.uniforms.uImageAspect.value = video.videoWidth / video.videoHeight;
        ambient.visible = true;
      } else ambient.visible = false;
      started = performance.now();
      lastFrame = 0;
      resize();
      render(started);
    },
  };
}
