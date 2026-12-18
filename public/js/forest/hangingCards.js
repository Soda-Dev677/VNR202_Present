import * as THREE from '../vendor/three.module.min.js';
                                                 
import { createBotanicalArtworkTexture } from './textures.js';
import { BOTANICAL_PRINTS,                                              } from './types.js';

                                  
                
                           
                          
                         
                      
                                          
                                    
                           
                 
                 
               
               
                 
                    
                
 

                                     
                     
                           
                          
                                                
                                                                                                
                  
               
                    
                         
                                
                                 
            
                      
 

export function buildHangingCards(
  anchors              ,
  paperTexture                     ,
  maxAnisotropy        ,
)                     {
  const group = new THREE.Group();
  const geometries                         = [];
  const materials                   = [];
  const artworkTextureCache = new Map                             ();

  const getArtworkTexture = (id        ) => {
    let tex = artworkTextureCache.get(id);
    if (!tex) {
      tex = createBotanicalArtworkTexture(id, maxAnisotropy);
      artworkTextureCache.set(id, tex);
    }
    return tex;
  };

  // Pre-warm both collections so switching tabs is instant & glitch-free
  for (const mode of ['places', 'inhabitants']                    ) {
    for (const item of BOTANICAL_PRINTS[mode]) {
      getArtworkTexture(item.id);
    }
  }

  const wireMat = new THREE.MeshStandardMaterial({
    color: new THREE.Color('#27231e'),
    roughness: 0.42,
    metalness: 0.78,
  });
  const eyeletMat = new THREE.MeshStandardMaterial({
    color: new THREE.Color('#5a4b38'),
    roughness: 0.28,
    metalness: 0.88,
  });
  const paperMat = new THREE.MeshStandardMaterial({
    map: paperTexture,
    color: new THREE.Color('#f4efe4'),
    roughness: 0.88,
    metalness: 0.02,
  });
  const backMat = new THREE.MeshStandardMaterial({
    map: paperTexture,
    color: new THREE.Color('#dfd7c5'),
    roughness: 0.92,
    metalness: 0.01,
  });
  materials.push(wireMat, eyeletMat, paperMat, backMat);

  const cards                    = [];
  const hitMeshes               = [];
  const initialSpecs = BOTANICAL_PRINTS.places;

  anchors.forEach((anchor, index) => {
    const spec = initialSpecs[index];
    const pivotGroup = new THREE.Group();
    pivotGroup.position.copy(anchor.position);
    // Bring center card slightly forward in Z for layered foreground parallax just like the photo
    if (index === 2) {
      pivotGroup.position.z += 0.22;
    } else if (index === 1 || index === 3) {
      pivotGroup.position.z -= 0.08;
    } else {
      pivotGroup.position.z += 0.06;
    }
    group.add(pivotGroup);

    // 1. Wrap-around wire collar gripping the physical root
    const wrapRadius = anchor.rootRadius * 1.08;
    const collarGeom = new THREE.TorusGeometry(wrapRadius, 0.011, 8, 24);
    // Align collar plane roughly perpendicular to root tangent
    const collarQuat = new THREE.Quaternion().setFromUnitVectors(
      new THREE.Vector3(0, 0, 1),
      anchor.tangent,
    );
    const collarMesh = new THREE.Mesh(collarGeom, wireMat);
    collarMesh.position.set(0, anchor.rootRadius * 0.68, 0);
    collarMesh.quaternion.copy(collarQuat);
    collarMesh.castShadow = true;
    pivotGroup.add(collarMesh);
    geometries.push(collarGeom);

    // 2. Swinging Pendulum Assembly
    const cardGroup = new THREE.Group();
    cardGroup.rotation.y = spec.restYawY;
    cardGroup.rotation.z = spec.restTiltZ;
    pivotGroup.add(cardGroup);

    // Twisted hanging wire from root collar down to eyelet
    const drop = spec.wireDropLength;
    const wireCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0, anchor.rootRadius * 0.1, 0),
      new THREE.Vector3(0.014, -drop * 0.42, 0.01),
      new THREE.Vector3(-0.01, -drop * 0.78, -0.008),
      new THREE.Vector3(0, -drop, 0),
    ]);
    const wireGeom = new THREE.TubeGeometry(wireCurve, 18, 0.0085, 7, false);
    const wireMesh = new THREE.Mesh(wireGeom, wireMat);
    wireMesh.castShadow = true;
    cardGroup.add(wireMesh);
    geometries.push(wireGeom);

    // Metallic bronze eyelet ring at top of card
    const eyeletGeom = new THREE.TorusGeometry(0.028, 0.007, 8, 20);
    const eyeletMesh = new THREE.Mesh(eyeletGeom, eyeletMat);
    eyeletMesh.position.set(0, -drop - 0.024, 0);
    eyeletMesh.castShadow = true;
    cardGroup.add(eyeletMesh);
    geometries.push(eyeletGeom);

    // Card dimensions (Polaroid/archival print proportions)
    const cardW = 1.02 * spec.cardScale;
    const cardH = 1.24 * spec.cardScale;
    const cardDepth = 0.018;
    const cardCenterY = -drop - 0.028 - cardH * 0.5;

    // Archival paper backing slab
    const slabGeom = new THREE.BoxGeometry(cardW, cardH, cardDepth);
    const slabMesh = new THREE.Mesh(slabGeom, [
      backMat,
      backMat,
      backMat,
      backMat,
      paperMat,
      backMat,
    ]);
    slabMesh.position.set(0, cardCenterY, 0);
    slabMesh.castShadow = true;
    slabMesh.receiveShadow = true;
    cardGroup.add(slabMesh);
    geometries.push(slabGeom);

    // Front botanical artwork face (with wide classic top/side/bottom borders)
    const marginSide = cardW * 0.088;
    const marginTop = cardH * 0.085;
    const marginBottom = cardH * 0.105;
    const artW = cardW - marginSide * 2;
    const artH = cardH - marginTop - marginBottom;

    // Print the complete front, including its margins, on one surface so
    // lighting cannot give the paper border and text area different colors.
    const artGeom = new THREE.PlaneGeometry(cardW, cardH);
    const artMaterial = new THREE.MeshBasicMaterial({
      map: getArtworkTexture(spec.id),
      toneMapped: false,
      polygonOffset: true,
      polygonOffsetFactor: -1,
      polygonOffsetUnits: -1,
    });
    materials.push(artMaterial);

    const artMesh = new THREE.Mesh(artGeom, artMaterial);
    artMesh.position.set(0, cardCenterY, cardDepth * 0.5 + 0.0015);
    artMesh.receiveShadow = true;
    cardGroup.add(artMesh);
    geometries.push(artGeom);

    // Back botanical plate inset (subtle darker archival linen frame so 360° orbit looks intentional)
    const backPlateGeom = new THREE.PlaneGeometry(artW * 0.92, artH * 0.92);
    const backPlateMesh = new THREE.Mesh(backPlateGeom, backMat);
    backPlateMesh.position.set(0, cardCenterY, -cardDepth * 0.5 - 0.0015);
    backPlateMesh.rotation.y = Math.PI;
    cardGroup.add(backPlateMesh);
    geometries.push(backPlateGeom);

    // Dedicated raycast hit target on Layer 1
    const hitGeom = new THREE.BoxGeometry(cardW * 1.04, cardH * 1.04, 0.08);
    const hitMat = new THREE.MeshBasicMaterial({ visible: false });
    const hitMesh = new THREE.Mesh(hitGeom, hitMat);
    hitMesh.position.set(0, cardCenterY, 0);
    hitMesh.layers.set(1);
    hitMesh.userData.cardIndex = index;
    cardGroup.add(hitMesh);
    geometries.push(hitGeom);
    materials.push(hitMat);
    hitMeshes.push(hitMesh);

    cards.push({
      index,
      spec,
      pivotGroup,
      cardGroup,
      hitMesh,
      artMaterial,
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
      phase: index * 1.37 + 0.5,
    });
  });

  const setCollection = (mode                ) => {
    const specs = BOTANICAL_PRINTS[mode];
    cards.forEach((card, i) => {
      const nextSpec = specs[i];
      card.spec = nextSpec;
      card.artMaterial.map = getArtworkTexture(nextSpec.id);
      card.artMaterial.needsUpdate = true;
      // Gentle physical flutter impulse when swapping collection
      card.velX += (i % 2 === 0 ? 1 : -1) * 0.35;
      card.velTwistY += (i - 2) * 0.28;
    });
  };

  const nudgeCard = (
    index        ,
    impulseX        ,
    impulseZ        ,
    twistImpulse = 0,
  ) => {
    const card = cards[index];
    if (!card) return;
    card.velX += impulseX;
    card.velZ += impulseZ;
    card.velTwistY += twistImpulse;
  };

  const updatePhysics = (
    dt        ,
    elapsed        ,
    windStrength        ,
    hoveredIndex               ,
    selectedIndex               ,
  ) => {
    const clampedDt = Math.min(dt, 0.05);
    const stiffness = 14.0;
    const damping = 2.6;

    for (const card of cards) {
      const isSelected = selectedIndex === card.index;
      const isHovered = hoveredIndex === card.index;

      // Ambient forest breeze gusting along X/Z
      const windAmp = isSelected ? 0 : windStrength;
      const gustX =
        (Math.sin(elapsed * 1.05 + card.phase) * 0.032 +
          Math.sin(elapsed * 2.15 + card.phase * 1.7) * 0.014) *
        windAmp;
      const gustZ =
        (Math.cos(elapsed * 0.92 + card.phase * 0.8) * 0.022 +
          Math.sin(elapsed * 1.85 + card.phase) * 0.01) *
        windAmp;
      const gustTwist = Math.sin(elapsed * 0.78 + card.phase * 1.3) * 0.045 * windAmp;

      // Damped harmonic spring back toward rest + wind target
      const targetX = gustX + (isHovered ? -0.045 : 0);
      const targetZ = gustZ;
      const targetTwist = gustTwist;

      card.velX += ((targetX - card.swingX) * stiffness - card.velX * damping) * clampedDt;
      card.velZ += ((targetZ - card.swingZ) * stiffness - card.velZ * damping) * clampedDt;
      card.velTwistY +=
        ((targetTwist - card.twistY) * (stiffness * 0.75) - card.velTwistY * (damping * 0.9)) *
        clampedDt;

      card.swingX += card.velX * clampedDt;
      card.swingZ += card.velZ * clampedDt;
      card.twistY += card.velTwistY * clampedDt;

      // When selected for close inspection, gently straighten tilt so the illustration reads crisply
      const targetRestTilt = isSelected ? 0 : card.spec.restTiltZ;
      const targetRestYaw = isSelected ? 0 : card.spec.restYawY;

      card.cardGroup.rotation.x = card.swingX;
      card.cardGroup.rotation.z = THREE.MathUtils.damp(
        card.cardGroup.rotation.z,
        targetRestTilt + card.swingZ,
        6,
        clampedDt,
      );
      card.cardGroup.rotation.y = THREE.MathUtils.damp(
        card.cardGroup.rotation.y,
        targetRestYaw + card.twistY,
        6,
        clampedDt,
      );
    }
  };

  const dispose = () => {
    geometries.forEach((g) => g.dispose());
    materials.forEach((m) => m.dispose());
    artworkTextureCache.forEach((t) => t.dispose());
  };

  return {
    group,
    cards,
    hitMeshes,
    setCollection,
    nudgeCard,
    updatePhysics,
    dispose,
  };
}
