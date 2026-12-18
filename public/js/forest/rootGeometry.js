import * as THREE from '../vendor/three.module.min.js';
                                                                 

                             
                          
                         
                     
 

                                    
                         
                             
                           
                
                  
 

                                   
                     
                        
                                
                                  
                                                              
                      
 

                              
                                
                          
                         
                      
                    
                    
                     
                     
                   
                         
 

/**
 * Builds a parallel-transport swept BufferGeometry with organic radius tapering,
 * bark ridge fluting, helical twist, and natural knot swellings.
 */
export function createTaperedRootGeometry(opts                    )                       {
  const {
    curve,
    tubularSegments,
    radialSegments,
    radiusStart,
    radiusEnd,
    fluteAmp = 0.14,
    fluteFreq = 5,
    twistRate = 10,
    knotAmp = 0.12,
    uvLengthScale = 0.55,
  } = opts;

  const frames = tubularSegments + 1;
  const ringVerts = radialSegments + 1;
  const vertCount = frames * ringVerts;

  const positions = new Float32Array(vertCount * 3);
  const uvs = new Float32Array(vertCount * 2);
  const indices           = [];

  const curveLen = Math.max(0.5, curve.getLength());
  const points = curve.getSpacedPoints(tubularSegments);

  // Parallel-transport frame initialization
  const tangents                  = [];
  for (let i = 0; i < frames; i++) {
    tangents.push(curve.getTangentAt(i / tubularSegments).normalize());
  }

  const normals                  = [];
  const binormals                  = [];

  const up = Math.abs(tangents[0].y) < 0.9 ? new THREE.Vector3(0, 1, 0) : new THREE.Vector3(1, 0, 0);
  const n0 = new THREE.Vector3().crossVectors(up, tangents[0]).normalize();
  const b0 = new THREE.Vector3().crossVectors(tangents[0], n0).normalize();
  normals.push(n0);
  binormals.push(b0);

  const rotAxis = new THREE.Vector3();
  const qRot = new THREE.Quaternion();

  for (let i = 1; i < frames; i++) {
    const prevT = tangents[i - 1];
    const curT = tangents[i];
    const nPrev = normals[i - 1].clone();
    rotAxis.crossVectors(prevT, curT);
    const axisLen = rotAxis.length();
    if (axisLen > 1e-6) {
      rotAxis.divideScalar(axisLen);
      const angle = Math.acos(THREE.MathUtils.clamp(prevT.dot(curT), -1, 1));
      qRot.setFromAxisAngle(rotAxis, angle);
      nPrev.applyQuaternion(qRot);
    }
    nPrev.normalize();
    const bCur = new THREE.Vector3().crossVectors(curT, nPrev).normalize();
    normals.push(nPrev);
    binormals.push(bCur);
  }

  const vOffset = new THREE.Vector3();
  for (let i = 0; i < frames; i++) {
    const t = i / tubularSegments;
    const p = points[i];
    const n = normals[i];
    const b = binormals[i];

    // Smooth taper + subtle organic knot swellings
    const baseR = THREE.MathUtils.lerp(radiusStart, radiusEnd, Math.pow(t, 0.92));
    const knotWave =
      1 +
      knotAmp * Math.sin(t * Math.PI * 7.0 + 0.6) +
      knotAmp * 0.55 * Math.cos(t * Math.PI * 13.0);

    for (let j = 0; j < ringVerts; j++) {
      const u = j / radialSegments;
      const theta = u * Math.PI * 2;
      const flute =
        1 +
        fluteAmp * Math.sin(theta * fluteFreq + t * twistRate) +
        fluteAmp * 0.45 * Math.cos(theta * 2 - t * (twistRate * 0.65));

      const r = Math.max(0.002, baseR * knotWave * flute);
      const cosA = Math.cos(theta);
      const sinA = Math.sin(theta);

      vOffset.copy(n).multiplyScalar(cosA * r).addScaledVector(b, sinA * r).add(p);

      const idx = i * ringVerts + j;
      positions[idx * 3] = vOffset.x;
      positions[idx * 3 + 1] = vOffset.y;
      positions[idx * 3 + 2] = vOffset.z;

      uvs[idx * 2] = u * 1.6;
      uvs[idx * 2 + 1] = t * curveLen * uvLengthScale;
    }
  }

  for (let i = 0; i < tubularSegments; i++) {
    for (let j = 0; j < radialSegments; j++) {
      const a = i * ringVerts + j;
      const b = (i + 1) * ringVerts + j;
      const c = (i + 1) * ringVerts + (j + 1);
      const d = i * ringVerts + (j + 1);
      indices.push(a, b, d);
      indices.push(b, c, d);
    }
  }

  const geom = new THREE.BufferGeometry();
  geom.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  geom.setAttribute('uv', new THREE.BufferAttribute(uvs, 2));
  geom.setIndex(indices);
  geom.computeVertexNormals();
  return geom;
}

/**
 * Builds a single curved 3D rainforest leaf blade with central midrib V-fold
 * and natural downward tip arch, pivoted at its stem base (0, 0, 0).
 */
export function createLeafBladeGeometry()                       {
  const segLen = 7;
  const segW = 2; // left edge, midrib, right edge
  const positions           = [];
  const uvs           = [];
  const indices           = [];

  const length = 0.34;
  const maxHalfW = 0.115;

  for (let i = 0; i <= segLen; i++) {
    const t = i / segLen;
    // Teardrop botanical profile
    const widthProfile = Math.sin(Math.pow(t, 0.65) * Math.PI) * (1 - t * 0.15);
    const halfW = maxHalfW * widthProfile;
    const z = t * length;
    // Gentle arch up then droop at tip
    const archY = Math.sin(t * Math.PI * 0.85) * 0.032 - Math.pow(t, 2.4) * 0.055;

    for (let j = 0; j <= segW; j++) {
      const side = j - 1; // -1, 0, 1
      const x = side * halfW;
      // V-fold upward from midrib
      const foldY = Math.abs(side) * 0.016 * widthProfile;
      positions.push(x, archY + foldY, z);
      uvs.push(j / segW, 1 - t);
    }
  }

  for (let i = 0; i < segLen; i++) {
    const row = i * 3;
    const nextRow = (i + 1) * 3;
    // Left half
    indices.push(row + 0, nextRow + 0, row + 1);
    indices.push(row + 1, nextRow + 0, nextRow + 1);
    // Right half
    indices.push(row + 1, nextRow + 1, row + 2);
    indices.push(row + 2, nextRow + 1, nextRow + 2);
  }

  const geom = new THREE.BufferGeometry();
  geom.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geom.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  geom.setIndex(indices);
  geom.computeVertexNormals();
  return geom;
}

// Reusable scratch math objects for zero-GC wind animation
const _dummyMatrix = new THREE.Matrix4();
const _swayQuat = new THREE.Quaternion();
const _finalQuat = new THREE.Quaternion();
const _swayEuler = new THREE.Euler();

export function buildRootSystem(
  barkTextures                ,
  leafTextures                ,
)                   {
  const group = new THREE.Group();
  const geometries                         = [];

  const barkMaterial = new THREE.MeshStandardMaterial({
    map: barkTextures.map,
    bumpMap: barkTextures.bumpMap,
    bumpScale: 0.042,
    roughnessMap: barkTextures.roughnessMap,
    roughness: 0.88,
    metalness: 0.01,
    color: new THREE.Color('#d7b382'),
    emissive: new THREE.Color('#78502c'),
    emissiveIntensity: 0.3,
  });

  const secondaryBarkMaterial = new THREE.MeshStandardMaterial({
    map: barkTextures.map,
    bumpMap: barkTextures.bumpMap,
    bumpScale: 0.032,
    roughnessMap: barkTextures.roughnessMap,
    roughness: 0.92,
    metalness: 0.02,
    color: new THREE.Color('#c5a174'),
    emissive: new THREE.Color('#78502c'),
    emissiveIntensity: 0.25,
  });

  const leafMaterial = new THREE.MeshStandardMaterial({
    map: leafTextures.map,
    bumpMap: leafTextures.bumpMap,
    bumpScale: 0.014,
    roughness: 0.86,
    metalness: 0.01,
    side: THREE.DoubleSide,
  });

  // 1. Primary Arching Main Root Spine (sweeps left-top -> center dip -> right-top)
  const mainSpinePts = [
    new THREE.Vector3(-6.2, 2.75, -0.55),
    new THREE.Vector3(-4.4, 2.15, -0.22),
    new THREE.Vector3(-2.95, 1.82, -0.06),
    new THREE.Vector3(-1.45, 1.62, 0.08),
    new THREE.Vector3(0.05, 1.56, 0.16),
    new THREE.Vector3(1.58, 1.67, 0.05),
    new THREE.Vector3(3.05, 1.88, -0.08),
    new THREE.Vector3(4.55, 2.14, -0.26),
    new THREE.Vector3(6.1, 2.48, -0.55),
  ];
  const mainCurve = new THREE.CatmullRomCurve3(mainSpinePts, false, 'catmullrom', 0.45);
  const mainGeom = createTaperedRootGeometry({
    curve: mainCurve,
    tubularSegments: 130,
    radialSegments: 16,
    radiusStart: 0.175,
    radiusEnd: 0.075,
    fluteAmp: 0.16,
    fluteFreq: 5,
    twistRate: 11,
    knotAmp: 0.1,
  });
  geometries.push(mainGeom);
  const mainMesh = new THREE.Mesh(mainGeom, barkMaterial);
  mainMesh.castShadow = true;
  mainMesh.receiveShadow = true;
  group.add(mainMesh);

  // 2. Three Intertwined Helical Braided Strands wrapping around main spine
  const braidConfigs = [
    {
      radiusOffset: 0.11,
      turns: 3.1,
      phase: 0.3,
      rStart: 0.095,
      rEnd: 0.028,
      tMin: 0.03,
      tMax: 0.97,
    },
    {
      radiusOffset: 0.105,
      turns: 2.6,
      phase: 2.4,
      rStart: 0.082,
      rEnd: 0.022,
      tMin: 0.06,
      tMax: 0.94,
    },
    {
      radiusOffset: 0.092,
      turns: -2.2,
      phase: 4.1,
      rStart: 0.068,
      rEnd: 0.018,
      tMin: 0.1,
      tMax: 0.91,
    },
  ];

  const braidCurves                           = [];

  for (const cfg of braidConfigs) {
    const pts                  = [];
    const steps = 28;
    for (let i = 0; i <= steps; i++) {
      const u = i / steps;
      const t = THREE.MathUtils.lerp(cfg.tMin, cfg.tMax, u);
      const basePos = mainCurve.getPointAt(t);
      const tan = mainCurve.getTangentAt(t);

      // Local frame around main curve
      const refUp = new THREE.Vector3(0, 1, 0);
      const side = new THREE.Vector3().crossVectors(tan, refUp).normalize();
      const upOrtho = new THREE.Vector3().crossVectors(side, tan).normalize();

      const angle = cfg.phase + u * Math.PI * 2 * cfg.turns;
      const wobble = 1 + 0.25 * Math.sin(u * 15 + cfg.phase);
      const off = cfg.radiusOffset * wobble;

      const pt = basePos
        .clone()
        .addScaledVector(side, Math.cos(angle) * off)
        .addScaledVector(upOrtho, Math.sin(angle) * off * 0.88);
      pts.push(pt);
    }

    const bCurve = new THREE.CatmullRomCurve3(pts, false, 'catmullrom', 0.5);
    braidCurves.push(bCurve);
    const bGeom = createTaperedRootGeometry({
      curve: bCurve,
      tubularSegments: 100,
      radialSegments: 12,
      radiusStart: cfg.rStart,
      radiusEnd: cfg.rEnd,
      fluteAmp: 0.12,
      fluteFreq: 4,
      twistRate: 8,
      knotAmp: 0.13,
    });
    geometries.push(bGeom);
    const bMesh = new THREE.Mesh(bGeom, barkMaterial);
    bMesh.castShadow = true;
    bMesh.receiveShadow = true;
    group.add(bMesh);
  }

  // 3. Upper Canopy Forks & Sweeping Side Branches (giving rich organic silhouette)
  const branchPointSets                                                          = [
    // Upper-left sweeping canopy arch
    {
      pts: [
        new THREE.Vector3(-4.1, 2.08, -0.18),
        new THREE.Vector3(-3.05, 2.42, -0.12),
        new THREE.Vector3(-1.55, 2.58, -0.25),
        new THREE.Vector3(-0.2, 2.42, -0.35),
      ],
      r0: 0.068,
      r1: 0.012,
    },
    // Upper-center-right sweeping fork
    {
      pts: [
        new THREE.Vector3(-1.25, 1.66, 0.08),
        new THREE.Vector3(-0.2, 2.15, 0.02),
        new THREE.Vector3(1.15, 2.45, -0.15),
        new THREE.Vector3(2.75, 2.65, -0.32),
      ],
      r0: 0.056,
      r1: 0.01,
    },
    // Upper-right arching twig
    {
      pts: [
        new THREE.Vector3(1.75, 1.72, 0.02),
        new THREE.Vector3(2.85, 2.12, -0.05),
        new THREE.Vector3(4.1, 2.52, -0.22),
        new THREE.Vector3(5.2, 2.82, -0.45),
      ],
      r0: 0.052,
      r1: 0.009,
    },
    // Upper-left upward fork
    {
      pts: [
        new THREE.Vector3(-4.65, 2.22, -0.24),
        new THREE.Vector3(-4.15, 2.75, -0.28),
        new THREE.Vector3(-3.3, 3.05, -0.4),
      ],
      r0: 0.058,
      r1: 0.01,
    },
    // Sinuous under-slung hanging loop left-center
    {
      pts: [
        new THREE.Vector3(-3.55, 1.92, -0.08),
        new THREE.Vector3(-2.45, 1.56, 0.14),
        new THREE.Vector3(-1.2, 1.48, 0.18),
        new THREE.Vector3(-0.4, 1.62, 0.12),
      ],
      r0: 0.045,
      r1: 0.014,
    },
    // Sinuous under-slung hanging loop right-center
    {
      pts: [
        new THREE.Vector3(0.55, 1.56, 0.14),
        new THREE.Vector3(1.55, 1.44, 0.16),
        new THREE.Vector3(2.65, 1.66, 0.06),
        new THREE.Vector3(3.45, 1.92, -0.08),
      ],
      r0: 0.044,
      r1: 0.012,
    },
  ];

  // 4. Downward Curling Aerial Rootlets / Tendrils
  const tendrilPointSets                                                          = [
    {
      pts: [
        new THREE.Vector3(-3.8, 1.95, -0.1),
        new THREE.Vector3(-3.95, 1.58, -0.02),
        new THREE.Vector3(-3.75, 1.25, 0.08),
        new THREE.Vector3(-3.9, 1.02, 0.02),
      ],
      r0: 0.024,
      r1: 0.005,
    },
    {
      pts: [
        new THREE.Vector3(-2.22, 1.68, 0.08),
        new THREE.Vector3(-2.28, 1.38, 0.18),
        new THREE.Vector3(-2.12, 1.12, 0.24),
      ],
      r0: 0.02,
      r1: 0.004,
    },
    {
      pts: [
        new THREE.Vector3(-0.75, 1.56, 0.15),
        new THREE.Vector3(-0.62, 1.32, 0.22),
        new THREE.Vector3(-0.78, 1.1, 0.18),
      ],
      r0: 0.02,
      r1: 0.004,
    },
    {
      pts: [
        new THREE.Vector3(0.85, 1.55, 0.14),
        new THREE.Vector3(0.96, 1.28, 0.22),
        new THREE.Vector3(0.82, 1.05, 0.16),
      ],
      r0: 0.019,
      r1: 0.004,
    },
    {
      pts: [
        new THREE.Vector3(2.35, 1.72, 0.05),
        new THREE.Vector3(2.44, 1.42, 0.14),
        new THREE.Vector3(2.28, 1.16, 0.08),
      ],
      r0: 0.021,
      r1: 0.005,
    },
    {
      pts: [
        new THREE.Vector3(3.85, 1.98, -0.14),
        new THREE.Vector3(3.98, 1.58, -0.06),
        new THREE.Vector3(3.82, 1.24, 0.04),
      ],
      r0: 0.024,
      r1: 0.005,
    },
  ];

  const allSubCurves                           = [mainCurve, ...braidCurves];

  for (const spec of [...branchPointSets, ...tendrilPointSets]) {
    const c = new THREE.CatmullRomCurve3(spec.pts, false, 'catmullrom', 0.5);
    allSubCurves.push(c);
    const g = createTaperedRootGeometry({
      curve: c,
      tubularSegments: 42,
      radialSegments: 9,
      radiusStart: spec.r0,
      radiusEnd: spec.r1,
      fluteAmp: 0.1,
      fluteFreq: 3,
      twistRate: 6,
      knotAmp: 0.12,
    });
    geometries.push(g);
    const m = new THREE.Mesh(g, secondaryBarkMaterial);
    m.castShadow = true;
    m.receiveShadow = true;
    group.add(m);
  }

  // 5. Compute the 5 Exact Anchor Points along the underside of the main root
  const anchorTValues = [0.245, 0.375, 0.505, 0.635, 0.765];
  const anchors               = anchorTValues.map((t) => {
    const pos = mainCurve.getPointAt(t);
    const tan = mainCurve.getTangentAt(t).normalize();
    const radiusAtT = THREE.MathUtils.lerp(0.175, 0.075, Math.pow(t, 0.92));
    // Anchor sits slightly below center of main root cross-section
    pos.y -= radiusAtT * 0.68;
    return { position: pos, tangent: tan, rootRadius: radiusAtT };
  });

  // 6. Curved 3D Botanical Rainforest Leaves (InstancedMesh)
  const leafStates                      = [];
  const leafColors                = [];
  const leafPalette = ['#e9b65c', '#c68a36', '#f0c878', '#ad6c29', '#dca34a'];

  // Deterministic pseudo-random helper
  let seed = 1087;
  const rand = () => {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    return seed / 4294967296;
  };

  const tempUp = new THREE.Vector3(0, 1, 0);
  const tempMat = new THREE.Matrix4();
  const tempEuler = new THREE.Euler();

  // Scatter leaves naturally along curves (avoiding excessive clutter directly over card hangers)
  allSubCurves.forEach((curve, curveIdx) => {
    const countOnCurve = curveIdx === 0 ? 22 : curveIdx < 4 ? 14 : 7;
    for (let i = 0; i < countOnCurve; i++) {
      const t = 0.08 + (i / countOnCurve) * 0.84 + (rand() - 0.5) * 0.04;
      const clampedT = THREE.MathUtils.clamp(t, 0.04, 0.96);
      const pt = curve.getPointAt(clampedT);
      const tan = curve.getTangentAt(clampedT).normalize();

      // Side vector
      const side = new THREE.Vector3().crossVectors(tan, tempUp).normalize();
      const angleAround = (rand() > 0.5 ? 1 : -1) * (0.35 + rand() * 1.15);
      const radialDir = new THREE.Vector3()
        .copy(side)
        .multiplyScalar(Math.cos(angleAround))
        .addScaledVector(tempUp, Math.sin(angleAround) * 0.7 + 0.25)
        .normalize();

      const stemOffset = curveIdx === 0 ? 0.12 : 0.05;
      const pos = pt.clone().addScaledVector(radialDir, stemOffset);

      // Orient leaf blade outward along radialDir with natural droop
      const lookTarget = pos
        .clone()
        .addScaledVector(radialDir, 0.45)
        .addScaledVector(tan, (rand() - 0.5) * 0.4)
        .add(new THREE.Vector3(0, -0.18 - rand() * 0.22, 0));

      tempMat.lookAt(lookTarget, pos, tempUp);
      const baseQuat = new THREE.Quaternion().setFromRotationMatrix(tempMat);
      tempEuler.set((rand() - 0.5) * 0.4, (rand() - 0.5) * 0.3, (rand() - 0.5) * 0.7);
      baseQuat.multiply(new THREE.Quaternion().setFromEuler(tempEuler));

      const s = 0.68 + rand() * 0.68;
      const baseScale = new THREE.Vector3(s * (0.9 + rand() * 0.22), s, s * (0.92 + rand() * 0.25));

      leafStates.push({
        basePos: pos,
        baseQuat,
        baseScale,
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

  leafStates.forEach((st, idx) => {
    _dummyMatrix.compose(st.basePos, st.baseQuat, st.baseScale);
    leafMesh.setMatrixAt(idx, _dummyMatrix);
    leafMesh.setColorAt(idx, leafColors[idx]);
  });
  leafMesh.instanceMatrix.needsUpdate = true;
  if (leafMesh.instanceColor) leafMesh.instanceColor.needsUpdate = true;
  leafMesh.computeBoundingSphere();
  group.add(leafMesh);

  const updateWind = (elapsed        , windStrength        ) => {
    if (windStrength <= 0.001) return;
    for (let i = 0; i < leafStates.length; i++) {
      const st = leafStates[i];
      const wave = Math.sin(elapsed * 1.45 + st.phase + st.basePos.x * 0.6);
      const flutter = Math.cos(elapsed * 2.7 + st.phase * 1.7);
      _swayEuler.set(
        wave * st.swayAmp * windStrength,
        flutter * st.swayAmp * 0.55 * windStrength,
        wave * st.swayAmp * 0.7 * windStrength,
      );
      _swayQuat.setFromEuler(_swayEuler);
      _finalQuat.copy(st.baseQuat).multiply(_swayQuat);
      _dummyMatrix.compose(st.basePos, _finalQuat, st.baseScale);
      leafMesh.setMatrixAt(i, _dummyMatrix);
    }
    leafMesh.instanceMatrix.needsUpdate = true;
  };

  const dispose = () => {
    geometries.forEach((g) => g.dispose());
    barkMaterial.dispose();
    secondaryBarkMaterial.dispose();
    leafMaterial.dispose();
  };

  return { group, anchors, leafMesh, leafStates, updateWind, dispose };
}
