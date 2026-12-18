// Adapted from the user-supplied Hollowfern vertical root gallery.
import * as THREE from '../vendor/three.module.min.js';
import {
  createLeafBladeGeometry,
  createTaperedRootGeometry,
} from './rootGeometry.js?v=2';
import {
  createBotanicalArtworkTexture,
  createVerticalSectionBorderTexture,
} from './verticalTextures.js';
import {
  VERTICAL_SECTIONS,
} from './verticalTypes.js';
const _dummyMatrix = new THREE.Matrix4();
const _swayQuat = new THREE.Quaternion();
const _finalQuat = new THREE.Quaternion();
const _swayEuler = new THREE.Euler();
export function buildVerticalRootSystem(
  barkTextures                ,
  leafTextures                ,
  paperTexture                     ,
  maxAnisotropy        ,
)                     {
  const group = new THREE.Group();
  const geometries                         = [];
  const materials                   = [];
  const textures                  = [];
  const artworkTextureCache = new Map                             ();
  const getArtworkTexture = (id        ) => {
    let tex = artworkTextureCache.get(id);
    if (!tex) {
      tex = createBotanicalArtworkTexture(id, maxAnisotropy);
      artworkTextureCache.set(id, tex);
    }
    return tex;
  };
  for (const sec of VERTICAL_SECTIONS) {
    getArtworkTexture(sec.placesArtworkId);
    getArtworkTexture(sec.inhabitantsArtworkId);
  }
  const barkMaterial = new THREE.MeshStandardMaterial({
    map: barkTextures.map,
    bumpMap: barkTextures.bumpMap,
    bumpScale: 0.045,
    roughnessMap: barkTextures.roughnessMap,
    roughness: 0.88,
    metalness: 0.04,
    color: new THREE.Color('#d7b382'),
  });
  const branchBarkMaterial = new THREE.MeshStandardMaterial({
    map: barkTextures.map,
    bumpMap: barkTextures.bumpMap,
    bumpScale: 0.032,
    roughnessMap: barkTextures.roughnessMap,
    roughness: 0.91,
    metalness: 0.02,
    color: new THREE.Color('#c5a174'),
  });
  const leafMaterial = new THREE.MeshStandardMaterial({
    map: leafTextures.map,
    bumpMap: leafTextures.bumpMap,
    bumpScale: 0.014,
    roughness: 0.44,
    metalness: 0.04,
    side: THREE.DoubleSide,
  });
  const wireMat = new THREE.MeshStandardMaterial({
    color: new THREE.Color('#27231e'),
    roughness: 0.42,
    metalness: 0.78,
  });
  const eyeletMat = new THREE.MeshStandardMaterial({
    color: new THREE.Color('#6a5840'),
    roughness: 0.28,
    metalness: 0.88,
  });
  const backMat = new THREE.MeshStandardMaterial({
    map: paperTexture,
    color: new THREE.Color('#dfd7c5'),
    roughness: 0.92,
    metalness: 0.01,
  });
  materials.push(
    barkMaterial,
    branchBarkMaterial,
    leafMaterial,
    wireMat,
    eyeletMat,
    backMat,
  );
  // 1. Straight Central Vertical Root Spine (x ≈ 0, rising straight from floor to canopy)
  const verticalSpinePts = [
    new THREE.Vector3(-0.02, -3.15, 0.04),
    new THREE.Vector3(0.02, -2.05, 0.02),
    new THREE.Vector3(-0.02, -0.95, 0.0),
    new THREE.Vector3(0.02, 0.15, 0.03),
    new THREE.Vector3(-0.01, 1.25, 0.01),
    new THREE.Vector3(0.02, 2.35, -0.02),
    new THREE.Vector3(0.0, 3.35, -0.05),
  ];
  const mainVerticalCurve = new THREE.CatmullRomCurve3(verticalSpinePts, false, 'catmullrom', 0.45);
  const mainVertGeom = createTaperedRootGeometry({
    curve: mainVerticalCurve,
    tubularSegments: 120,
    radialSegments: 16,
    radiusStart: 0.26,
    radiusEnd: 0.125,
    fluteAmp: 0.16,
    fluteFreq: 6,
    twistRate: 10,
    knotAmp: 0.1,
  });
  geometries.push(mainVertGeom);
  const mainVertMesh = new THREE.Mesh(mainVertGeom, barkMaterial);
  mainVertMesh.castShadow = true;
  mainVertMesh.receiveShadow = true;
  group.add(mainVertMesh);
  // 2. Three Tight Helical Braided Strands twining straight up the central root
  const braidSpecs = [
    { offset: 0.135, turns: 3.1, phase: 0.2, r0: 0.105, r1: 0.035 },
    { offset: 0.12, turns: -2.4, phase: 2.3, r0: 0.09, r1: 0.028 },
    { offset: 0.105, turns: 2.0, phase: 4.3, r0: 0.075, r1: 0.022 },
  ];
  const subCurves                           = [mainVerticalCurve];
  const refRight = new THREE.Vector3(1, 0, 0);
  for (const cfg of braidSpecs) {
    const pts                  = [];
    const steps = 30;
    for (let i = 0; i <= steps; i++) {
      const u = i / steps;
      const t = THREE.MathUtils.lerp(0.02, 0.96, u);
      const basePos = mainVerticalCurve.getPointAt(t);
      const tan = mainVerticalCurve.getTangentAt(t).normalize();
      const sideA = new THREE.Vector3().crossVectors(tan, refRight).normalize();
      const sideB = new THREE.Vector3().crossVectors(sideA, tan).normalize();
      const theta = cfg.phase + u * Math.PI * 2 * cfg.turns;
      const taperOffset = cfg.offset * (1 - u * 0.35);
      pts.push(
        basePos
          .clone()
          .addScaledVector(sideA, Math.cos(theta) * taperOffset)
          .addScaledVector(sideB, Math.sin(theta) * taperOffset),
      );
    }
    const bCurve = new THREE.CatmullRomCurve3(pts, false, 'catmullrom', 0.5);
    subCurves.push(bCurve);
    const bGeom = createTaperedRootGeometry({
      curve: bCurve,
      tubularSegments: 88,
      radialSegments: 12,
      radiusStart: cfg.r0,
      radiusEnd: cfg.r1,
      fluteAmp: 0.12,
      fluteFreq: 4,
      twistRate: 8,
      knotAmp: 0.12,
    });
    geometries.push(bGeom);
    const bMesh = new THREE.Mesh(bGeom, barkMaterial);
    bMesh.castShadow = true;
    bMesh.receiveShadow = true;
    group.add(bMesh);
  }
  // 3. Three Primary Card-Bearing Lateral Branches (staggered Left / Right / Left along central vertical root)
  const holderBranches
     = [
    // 01. Archive — Upper-Left branch
    {
      pts: [
        new THREE.Vector3(-0.08, 1.38, 0.02),
        new THREE.Vector3(-0.68, 1.56, 0.09),
        new THREE.Vector3(-1.32, 1.58, 0.14),
        new THREE.Vector3(-1.95, 1.72, 0.04),
      ],
      r0: 0.095,
      r1: 0.018,
      anchorT: 0.62,
    },
    // 02. Retreat — Middle-Right branch
    {
      pts: [
        new THREE.Vector3(0.08, 0.36, 0.04),
        new THREE.Vector3(0.68, 0.58, 0.14),
        new THREE.Vector3(1.32, 0.56, 0.2),
        new THREE.Vector3(2.02, 0.72, 0.08),
      ],
      r0: 0.098,
      r1: 0.018,
      anchorT: 0.62,
    },
    // 03. Fragrance — Lower-Left branch
    {
      pts: [
        new THREE.Vector3(-0.08, -0.52, 0.02),
        new THREE.Vector3(-0.65, -0.26, 0.11),
        new THREE.Vector3(-1.26, -0.28, 0.16),
        new THREE.Vector3(-1.92, -0.14, 0.04),
      ],
      r0: 0.094,
      r1: 0.018,
      anchorT: 0.62,
    },
  ];
  // 4. Rich Secondary Canopy Branches, Sub-Forks, Buttress Roots & Dangling Tendrils ("nhiều cành chút")
  const extraBranches                                                          = [
    // Upper crown boughs (left & right)
    {
      pts: [
        new THREE.Vector3(0.05, 1.92, 0.0),
        new THREE.Vector3(0.85, 2.25, -0.08),
        new THREE.Vector3(1.85, 2.52, -0.22),
        new THREE.Vector3(2.75, 2.68, -0.35),
      ],
      r0: 0.085,
      r1: 0.012,
    },
    {
      pts: [
        new THREE.Vector3(-0.05, 2.18, -0.02),
        new THREE.Vector3(-0.88, 2.54, -0.12),
        new THREE.Vector3(-1.82, 2.75, -0.24),
        new THREE.Vector3(-2.65, 2.88, -0.38),
      ],
      r0: 0.082,
      r1: 0.012,
    },
    // Sub-fork off upper-left crown
    {
      pts: [
        new THREE.Vector3(-0.82, 2.48, -0.11),
        new THREE.Vector3(-1.35, 2.18, -0.18),
        new THREE.Vector3(-2.1, 2.12, -0.28),
      ],
      r0: 0.044,
      r1: 0.008,
    },
    // Sub-fork off upper-right crown
    {
      pts: [
        new THREE.Vector3(0.86, 2.22, -0.08),
        new THREE.Vector3(1.48, 1.96, -0.12),
        new THREE.Vector3(2.28, 1.88, -0.24),
      ],
      r0: 0.046,
      r1: 0.008,
    },
    // Mid-upper right sweeping limb
    {
      pts: [
        new THREE.Vector3(0.08, 1.18, 0.02),
        new THREE.Vector3(0.75, 1.48, -0.06),
        new THREE.Vector3(1.55, 1.66, -0.16),
        new THREE.Vector3(2.35, 1.54, -0.26),
      ],
      r0: 0.068,
      r1: 0.011,
    },
    // Mid-left secondary twig above Archive
    {
      pts: [
        new THREE.Vector3(-0.55, 1.54, 0.08),
        new THREE.Vector3(-1.05, 1.96, 0.0),
        new THREE.Vector3(-1.62, 2.18, -0.12),
      ],
      r0: 0.04,
      r1: 0.008,
    },
    // Mid-right secondary twig off Retreat branch
    {
      pts: [
        new THREE.Vector3(0.68, 0.56, 0.14),
        new THREE.Vector3(1.12, 0.98, 0.04),
        new THREE.Vector3(1.72, 1.14, -0.08),
      ],
      r0: 0.042,
      r1: 0.008,
    },
    // Lower-right balancing bough
    {
      pts: [
        new THREE.Vector3(0.1, -0.78, 0.02),
        new THREE.Vector3(0.78, -0.68, -0.06),
        new THREE.Vector3(1.52, -0.82, -0.15),
        new THREE.Vector3(2.24, -0.66, -0.24),
      ],
      r0: 0.064,
      r1: 0.01,
    },
    // Lower-right downward curling sub-branch
    {
      pts: [
        new THREE.Vector3(1.18, -0.74, -0.1),
        new THREE.Vector3(1.58, -1.16, -0.06),
        new THREE.Vector3(1.92, -1.48, 0.02),
      ],
      r0: 0.036,
      r1: 0.007,
    },
    // Lower-left secondary shoot off Fragrance branch
    {
      pts: [
        new THREE.Vector3(-0.72, -0.26, 0.11),
        new THREE.Vector3(-1.22, 0.12, 0.02),
        new THREE.Vector3(-1.78, 0.22, -0.08),
      ],
      r0: 0.038,
      r1: 0.008,
    },
    // Base Buttress Roots flaring into forest floor
    {
      pts: [
        new THREE.Vector3(-0.1, -1.85, 0.06),
        new THREE.Vector3(-0.62, -2.52, 0.26),
        new THREE.Vector3(-1.45, -3.12, 0.45),
      ],
      r0: 0.12,
      r1: 0.028,
    },
    {
      pts: [
        new THREE.Vector3(0.1, -1.88, 0.06),
        new THREE.Vector3(0.68, -2.56, 0.24),
        new THREE.Vector3(1.52, -3.12, 0.42),
      ],
      r0: 0.12,
      r1: 0.028,
    },
    {
      pts: [
        new THREE.Vector3(0.0, -2.02, -0.06),
        new THREE.Vector3(-0.42, -2.68, -0.34),
        new THREE.Vector3(-0.98, -3.15, -0.58),
      ],
      r0: 0.095,
      r1: 0.022,
    },
    {
      pts: [
        new THREE.Vector3(0.04, -2.05, -0.05),
        new THREE.Vector3(0.46, -2.72, -0.32),
        new THREE.Vector3(1.04, -3.15, -0.54),
      ],
      r0: 0.092,
      r1: 0.022,
    },
    // Dangling curling aerial rootlets / tendrils
    {
      pts: [
        new THREE.Vector3(-1.72, 1.65, 0.08),
        new THREE.Vector3(-1.86, 1.24, 0.14),
        new THREE.Vector3(-1.75, 0.88, 0.08),
      ],
      r0: 0.02,
      r1: 0.004,
    },
    {
      pts: [
        new THREE.Vector3(1.82, 0.65, 0.12),
        new THREE.Vector3(1.96, 0.26, 0.18),
        new THREE.Vector3(1.84, -0.1, 0.12),
      ],
      r0: 0.02,
      r1: 0.004,
    },
    {
      pts: [
        new THREE.Vector3(1.42, 1.62, -0.14),
        new THREE.Vector3(1.48, 1.22, -0.06),
        new THREE.Vector3(1.36, 0.94, -0.1),
      ],
      r0: 0.018,
      r1: 0.004,
    },
    {
      pts: [
        new THREE.Vector3(-1.68, -0.2, 0.08),
        new THREE.Vector3(-1.84, -0.58, 0.16),
        new THREE.Vector3(-1.72, -0.92, 0.1),
      ],
      r0: 0.019,
      r1: 0.004,
    },
    {
      pts: [
        new THREE.Vector3(0.42, 0.28, 0.12),
        new THREE.Vector3(0.48, -0.12, 0.2),
        new THREE.Vector3(0.38, -0.44, 0.15),
      ],
      r0: 0.017,
      r1: 0.004,
    },
    {
      pts: [
        new THREE.Vector3(-0.38, 1.05, 0.06),
        new THREE.Vector3(-0.44, 0.64, 0.15),
        new THREE.Vector3(-0.34, 0.34, 0.1),
      ],
      r0: 0.017,
      r1: 0.004,
    },
  ];
  for (const spec of extraBranches) {
    const c = new THREE.CatmullRomCurve3(spec.pts, false, 'catmullrom', 0.5);
    subCurves.push(c);
    const g = createTaperedRootGeometry({
      curve: c,
      tubularSegments: 40,
      radialSegments: 9,
      radiusStart: spec.r0,
      radiusEnd: spec.r1,
      fluteAmp: 0.11,
      fluteFreq: 4,
      twistRate: 6,
      knotAmp: 0.1,
    });
    geometries.push(g);
    const m = new THREE.Mesh(g, branchBarkMaterial);
    m.castShadow = true;
    m.receiveShadow = true;
    group.add(m);
  }
  // 5. Build the 3 Card-Bearing Branches & Mounted Hanging Content Cards
  const sections                        = [];
  const hitMeshes               = [];
  holderBranches.forEach((bSpec, idx) => {
    const spec = VERTICAL_SECTIONS[idx];
    const bCurve = new THREE.CatmullRomCurve3(bSpec.pts, false, 'catmullrom', 0.5);
    subCurves.push(bCurve);
    const bGeom = createTaperedRootGeometry({
      curve: bCurve,
      tubularSegments: 48,
      radialSegments: 10,
      radiusStart: bSpec.r0,
      radiusEnd: bSpec.r1,
      fluteAmp: 0.12,
      fluteFreq: 4,
      twistRate: 7,
      knotAmp: 0.11,
    });
    geometries.push(bGeom);
    const bMesh = new THREE.Mesh(bGeom, branchBarkMaterial);
    bMesh.castShadow = true;
    bMesh.receiveShadow = true;
    group.add(bMesh);
    const anchorPos = bCurve.getPointAt(bSpec.anchorT);
    const anchorTan = bCurve.getTangentAt(bSpec.anchorT).normalize();
    const radiusAtAnchor = THREE.MathUtils.lerp(bSpec.r0, bSpec.r1, bSpec.anchorT);
    const pivotGroup = new THREE.Group();
    pivotGroup.position.copy(anchorPos);
    pivotGroup.position.y -= radiusAtAnchor * 0.65;
    group.add(pivotGroup);
    // Wire collar gripping the branch
    const collarGeom = new THREE.TorusGeometry(radiusAtAnchor * 1.1, 0.01, 8, 22);
    const collarQuat = new THREE.Quaternion().setFromUnitVectors(
      new THREE.Vector3(0, 0, 1),
      anchorTan,
    );
    const collarMesh = new THREE.Mesh(collarGeom, wireMat);
    collarMesh.position.set(0, radiusAtAnchor * 0.65, 0);
    collarMesh.quaternion.copy(collarQuat);
    collarMesh.castShadow = true;
    pivotGroup.add(collarMesh);
    geometries.push(collarGeom);
    const cardGroup = new THREE.Group();
    cardGroup.rotation.y = spec.restYawY;
    cardGroup.rotation.z = spec.restTiltZ;
    pivotGroup.add(cardGroup);
    // Hanging twisted wire
    const drop = spec.wireDropLength;
    const wireCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0, radiusAtAnchor * 0.1, 0),
      new THREE.Vector3(0.012, -drop * 0.45, 0.008),
      new THREE.Vector3(-0.008, -drop * 0.8, -0.006),
      new THREE.Vector3(0, -drop, 0),
    ]);
    const wireGeom = new THREE.TubeGeometry(wireCurve, 16, 0.0075, 7, false);
    const wireMesh = new THREE.Mesh(wireGeom, wireMat);
    wireMesh.castShadow = true;
    cardGroup.add(wireMesh);
    geometries.push(wireGeom);
    // Bronze eyelet ring
    const eyeletGeom = new THREE.TorusGeometry(0.024, 0.006, 8, 18);
    const eyeletMesh = new THREE.Mesh(eyeletGeom, eyeletMat);
    eyeletMesh.position.set(0, -drop - 0.02, 0);
    eyeletMesh.castShadow = true;
    cardGroup.add(eyeletMesh);
    geometries.push(eyeletGeom);
    // Hanging Archival Polaroid Card
    const cardW = 1.0 * spec.cardScale;
    const cardH = 1.3 * spec.cardScale;
    const cardD = 0.018;
    const cardCenterY = -drop - 0.024 - cardH * 0.5;
    const slabMaterial = new THREE.MeshStandardMaterial({
      map: paperTexture,
      color: new THREE.Color('#f4efe4'),
      roughness: 0.88,
      metalness: 0.02,
      emissive: new THREE.Color('#78502c'),
      emissiveIntensity: 0,
    });
    materials.push(slabMaterial);
    const slabGeom = new THREE.BoxGeometry(cardW, cardH, cardD);
    const slabMesh = new THREE.Mesh(slabGeom, [
      backMat,
      backMat,
      backMat,
      backMat,
      slabMaterial,
      backMat,
    ]);
    slabMesh.position.set(0, cardCenterY, 0);
    slabMesh.castShadow = true;
    slabMesh.receiveShadow = true;
    cardGroup.add(slabMesh);
    geometries.push(slabGeom);
    // Botanical artwork plate inside card
    const marginSide = cardW * 0.085;
    const marginTop = cardH * 0.075;
    const marginBottom = cardH * 0.075;
    const artW = cardW - marginSide * 2;
    const artH = cardH - marginTop - marginBottom;
    const artOffsetY = cardCenterY + (marginBottom - marginTop) * 0.5;
    const artGeom = new THREE.PlaneGeometry(artW, artH);
    const artMaterial = new THREE.MeshStandardMaterial({
      map: getArtworkTexture(spec.placesArtworkId),
      roughness: 0.78,
      metalness: 0.02,
      polygonOffset: true,
      polygonOffsetFactor: -1,
      polygonOffsetUnits: -1,
    });
    materials.push(artMaterial);
    const artMesh = new THREE.Mesh(artGeom, artMaterial);
    artMesh.position.set(0, artOffsetY, cardD * 0.5 + 0.0015);
    artMesh.receiveShadow = true;
    cardGroup.add(artMesh);
    geometries.push(artGeom);
    // Bottom Polaroid Title Strip (01 Archive / 02 Retreat / 03 Fragrance)
    const placesCaptionTex = createVerticalSectionBorderTexture(
      spec.indexLabel,
      spec.title,
      spec.placesCaption,
      maxAnisotropy,
    );
    const inhabitantsCaptionTex = createVerticalSectionBorderTexture(
      spec.indexLabel,
      spec.title,
      spec.inhabitantsCaption,
      maxAnisotropy,
    );
    textures.push(placesCaptionTex, inhabitantsCaptionTex);
    const stripH = marginBottom * 0.84;
    const stripGeom = new THREE.PlaneGeometry(artW, stripH);
    const captionMaterial = new THREE.MeshStandardMaterial({
      map: placesCaptionTex,
      roughness: 0.88,
      metalness: 0.01,
      polygonOffset: true,
      polygonOffsetFactor: -1,
      polygonOffsetUnits: -1,
    });
    materials.push(captionMaterial);
    const stripMesh = new THREE.Mesh(stripGeom, captionMaterial);
    stripMesh.position.set(
      0,
      cardCenterY - cardH * 0.5 + marginBottom * 0.5,
      cardD * 0.5 + 0.0015,
    );
    stripMesh.receiveShadow = true;
    stripMesh.visible = false;
    cardGroup.add(stripMesh);
    geometries.push(stripGeom);
    // Back plate inset
    const backPlateGeom = new THREE.PlaneGeometry(artW * 0.92, cardH * 0.84);
    const backPlateMesh = new THREE.Mesh(backPlateGeom, backMat);
    backPlateMesh.position.set(0, cardCenterY, -cardD * 0.5 - 0.0015);
    backPlateMesh.rotation.y = Math.PI;
    cardGroup.add(backPlateMesh);
    geometries.push(backPlateGeom);
    // Raycast hit target on Layer 1
    const hitGeom = new THREE.BoxGeometry(cardW * 1.06, cardH * 1.06, 0.09);
    const hitMat = new THREE.MeshBasicMaterial({ visible: false });
    const hitMesh = new THREE.Mesh(hitGeom, hitMat);
    hitMesh.position.set(0, cardCenterY, 0);
    hitMesh.layers.set(1);
    hitMesh.userData.verticalSectionId = spec.id;
    cardGroup.add(hitMesh);
    geometries.push(hitGeom);
    materials.push(hitMat);
    hitMeshes.push(hitMesh);
    sections.push({
      spec,
      pivotGroup,
      cardGroup,
      hitMesh,
      artMaterial,
      captionMaterial,
      slabMaterial,
      placesCaptionTex,
      inhabitantsCaptionTex,
      worldInspectTarget: new THREE.Vector3(
        pivotGroup.position.x,
        pivotGroup.position.y + cardCenterY,
        pivotGroup.position.z,
      ),
      swingX: 0,
      swingZ: 0,
      velX: 0,
      velZ: 0,
      twistY: 0,
      velTwistY: 0,
      phase: idx * 1.7 + 0.4,
    });
  });
  // 6. Rich 3D Rainforest Leaves distributed along vertical trunk and lateral branches
  const leafStates                      = [];
  const leafColors                = [];
  const leafPalette = ['#e9b65c', '#c68a36', '#f0c878', '#ad6c29', '#dca34a'];
  let seed = 4817;
  const rand = () => {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    return seed / 4294967296;
  };
  const tempUp = new THREE.Vector3(0, 1, 0);
  const tempMat = new THREE.Matrix4();
  const tempEuler = new THREE.Euler();
  subCurves.forEach((curve, idx) => {
    const count = idx === 0 ? 18 : idx < 4 ? 8 : 5;
    for (let i = 0; i < count; i++) {
      const t = THREE.MathUtils.clamp(
        0.12 + (i / count) * 0.8 + (rand() - 0.5) * 0.05,
        0.06,
        0.95,
      );
      const pt = curve.getPointAt(t);
      const tan = curve.getTangentAt(t).normalize();
      const perp = new THREE.Vector3().crossVectors(tan, new THREE.Vector3(0, 0, 1));
      if (perp.lengthSq() < 0.01) perp.set(1, 0, 0);
      perp.normalize();
      const angle = (rand() > 0.5 ? 1 : -1) * (0.35 + rand() * 1.15);
      const radialDir = new THREE.Vector3()
        .copy(perp)
        .multiplyScalar(Math.cos(angle))
        .addScaledVector(new THREE.Vector3(0, 0, 1), Math.sin(angle) * 0.65 + 0.25)
        .normalize();
      const offsetR = idx === 0 ? 0.14 : 0.045;
      const pos = pt.clone().addScaledVector(radialDir, offsetR);
      const lookTarget = pos
        .clone()
        .addScaledVector(radialDir, 0.42)
        .add(new THREE.Vector3(0, -0.16 - rand() * 0.2, 0));
      tempMat.lookAt(lookTarget, pos, tempUp);
      const baseQuat = new THREE.Quaternion().setFromRotationMatrix(tempMat);
      tempEuler.set((rand() - 0.5) * 0.45, (rand() - 0.5) * 0.3, (rand() - 0.5) * 0.65);
      baseQuat.multiply(new THREE.Quaternion().setFromEuler(tempEuler));
      const s = 0.64 + rand() * 0.62;
      leafStates.push({
        basePos: pos,
        baseQuat,
        baseScale: new THREE.Vector3(s, s, s),
        phase: rand() * Math.PI * 2,
        swayAmp: 0.05 + rand() * 0.08,
      });
      leafColors.push(new THREE.Color(leafPalette[Math.floor(rand() * leafPalette.length)]));
    }
  });
  const leafGeom = createLeafBladeGeometry();
  geometries.push(leafGeom);
  const leafMesh = new THREE.InstancedMesh(leafGeom, leafMaterial, leafStates.length);
  leafMesh.castShadow = true;
  leafMesh.receiveShadow = true;
  leafStates.forEach((st, i) => {
    _dummyMatrix.compose(st.basePos, st.baseQuat, st.baseScale);
    leafMesh.setMatrixAt(i, _dummyMatrix);
    leafMesh.setColorAt(i, leafColors[i]);
  });
  leafMesh.instanceMatrix.needsUpdate = true;
  if (leafMesh.instanceColor) leafMesh.instanceColor.needsUpdate = true;
  leafMesh.computeBoundingSphere();
  group.add(leafMesh);
  const setCollection = (mode                ) => {
    sections.forEach((unit, idx) => {
      const artId =
        mode === 'places' ? unit.spec.placesArtworkId : unit.spec.inhabitantsArtworkId;
      unit.artMaterial.map = getArtworkTexture(artId);
      unit.artMaterial.needsUpdate = true;
      unit.captionMaterial.map =
        mode === 'places' ? unit.placesCaptionTex : unit.inhabitantsCaptionTex;
      unit.captionMaterial.needsUpdate = true;
      unit.velX += (idx % 2 === 0 ? 1 : -1) * 0.34;
      unit.velTwistY += (idx - 1) * 0.25;
    });
  };
  const nudgeSection = (
    id                   ,
    impulseX        ,
    impulseZ        ,
    twistImpulse = 0,
  ) => {
    const unit = sections.find((s) => s.spec.id === id);
    if (!unit) return;
    unit.velX += impulseX;
    unit.velZ += impulseZ;
    unit.velTwistY += twistImpulse;
  };
  const update = (
    dt        ,
    elapsed        ,
    windStrength        ,
    hoveredId                          ,
    selectedId                          ,
  ) => {
    const clampedDt = Math.min(dt, 0.05);
    if (windStrength > 0.001) {
      for (let i = 0; i < leafStates.length; i++) {
        const st = leafStates[i];
        const wave = Math.sin(elapsed * 1.4 + st.phase + st.basePos.y * 0.6);
        const flutter = Math.cos(elapsed * 2.6 + st.phase * 1.4);
        _swayEuler.set(
          wave * st.swayAmp * windStrength,
          flutter * st.swayAmp * 0.55 * windStrength,
          wave * st.swayAmp * 0.68 * windStrength,
        );
        _swayQuat.setFromEuler(_swayEuler);
        _finalQuat.copy(st.baseQuat).multiply(_swayQuat);
        _dummyMatrix.compose(st.basePos, _finalQuat, st.baseScale);
        leafMesh.setMatrixAt(i, _dummyMatrix);
      }
      leafMesh.instanceMatrix.needsUpdate = true;
    }
    const stiffness = 14.5;
    const damping = 2.7;
    for (const unit of sections) {
      const isSelected = selectedId === unit.spec.id;
      const isHovered = hoveredId === unit.spec.id;
      const windAmp = isSelected ? windStrength * 0.18 : windStrength;
      const targetX =
        (Math.sin(elapsed * 1.1 + unit.phase) * 0.03 +
          Math.sin(elapsed * 2.1 + unit.phase * 1.5) * 0.012) *
          windAmp +
        (isHovered ? -0.045 : 0);
      const targetZ = Math.cos(elapsed * 0.95 + unit.phase) * 0.02 * windAmp;
      const targetTwist = Math.sin(elapsed * 0.8 + unit.phase) * 0.042 * windAmp;
      unit.velX += ((targetX - unit.swingX) * stiffness - unit.velX * damping) * clampedDt;
      unit.velZ += ((targetZ - unit.swingZ) * stiffness - unit.velZ * damping) * clampedDt;
      unit.velTwistY +=
        ((targetTwist - unit.twistY) * (stiffness * 0.78) - unit.velTwistY * damping) *
        clampedDt;
      unit.swingX += unit.velX * clampedDt;
      unit.swingZ += unit.velZ * clampedDt;
      unit.twistY += unit.velTwistY * clampedDt;
      unit.cardGroup.rotation.x = unit.swingX;
      unit.cardGroup.rotation.z = THREE.MathUtils.damp(
        unit.cardGroup.rotation.z,
        (isSelected ? 0 : unit.spec.restTiltZ) + unit.swingZ,
        6,
        clampedDt,
      );
      unit.cardGroup.rotation.y = THREE.MathUtils.damp(
        unit.cardGroup.rotation.y,
        (isSelected ? 0 : unit.spec.restYawY) + unit.twistY,
        6,
        clampedDt,
      );
      unit.slabMaterial.emissiveIntensity = THREE.MathUtils.damp(
        unit.slabMaterial.emissiveIntensity,
        isSelected ? 0.12 : isHovered ? 0.06 : 0,
        8,
        clampedDt,
      );
    }
  };
  const dispose = () => {
    geometries.forEach((g) => g.dispose());
    materials.forEach((m) => m.dispose());
    textures.forEach((t) => t.dispose());
    artworkTextureCache.forEach((t) => t.dispose());
  };
  return {
    group,
    sections,
    hitMeshes,
    setCollection,
    nudgeSection,
    update,
    dispose,
  };
}
