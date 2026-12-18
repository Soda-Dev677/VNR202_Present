import * as THREE from '../vendor/three.module.min.js';

function mulberry32(seed        ) {
  let a = seed >>> 0;
  return function () {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

                                 
                           
                               
                                    
 

export function createBarkTextures(maxAnisotropy        )                 {
  const width = 512;
  const height = 512;
  const rng = mulberry32(4109);

  const albedoCanvas = document.createElement('canvas');
  albedoCanvas.width = width;
  albedoCanvas.height = height;
  const aCtx = albedoCanvas.getContext('2d') ;

  const bumpCanvas = document.createElement('canvas');
  bumpCanvas.width = width;
  bumpCanvas.height = height;
  const bCtx = bumpCanvas.getContext('2d') ;

  const roughCanvas = document.createElement('canvas');
  roughCanvas.width = width;
  roughCanvas.height = height;
  const rCtx = roughCanvas.getContext('2d') ;

  // Base warm deep bark umber
  aCtx.fillStyle = '#433123';
  aCtx.fillRect(0, 0, width, height);

  bCtx.fillStyle = '#7b7b7b';
  bCtx.fillRect(0, 0, width, height);

  rCtx.fillStyle = '#d4d4d4';
  rCtx.fillRect(0, 0, width, height);

  // Longitudinal fibrous bark ridges & deep furrows (U = around circumference, V = along root)
  for (let i = 0; i < 420; i++) {
    const x = rng() * width;
    const y = rng() * height;
    const len = 45 + rng() * 140;
    const w = 1.5 + rng() * 5.5;
    const isCrevice = rng() < 0.45;

    aCtx.strokeStyle = isCrevice
      ? `rgba(24, 16, 10, ${0.35 + rng() * 0.4})`
      : `rgba(${86 + Math.floor(rng() * 34)}, ${64 + Math.floor(rng() * 24)}, ${44 + Math.floor(rng() * 18)}, ${0.28 + rng() * 0.36})`;
    aCtx.lineWidth = w;
    aCtx.beginPath();
    aCtx.moveTo(x, y);
    aCtx.bezierCurveTo(
      x + (rng() - 0.5) * 14,
      y + len * 0.33,
      x + (rng() - 0.5) * 14,
      y + len * 0.66,
      x + (rng() - 0.5) * 10,
      y + len,
    );
    aCtx.stroke();

    const bumpVal = isCrevice ? 35 + Math.floor(rng() * 35) : 165 + Math.floor(rng() * 75);
    bCtx.strokeStyle = `rgba(${bumpVal},${bumpVal},${bumpVal},0.55)`;
    bCtx.lineWidth = w;
    bCtx.beginPath();
    bCtx.moveTo(x, y);
    bCtx.lineTo(x + (rng() - 0.5) * 10, y + len);
    bCtx.stroke();

    const roughVal = isCrevice ? 235 : 175 + Math.floor(rng() * 40);
    rCtx.strokeStyle = `rgba(${roughVal},${roughVal},${roughVal},0.5)`;
    rCtx.lineWidth = w;
    rCtx.beginPath();
    rCtx.moveTo(x, y);
    rCtx.lineTo(x + (rng() - 0.5) * 10, y + len);
    rCtx.stroke();
  }

  // Mossy damp olive & lichen patches
  for (let i = 0; i < 65; i++) {
    const x = rng() * width;
    const y = rng() * height;
    const rx = 6 + rng() * 18;
    const ry = 10 + rng() * 32;
    const grad = aCtx.createRadialGradient(x, y, 1, x, y, Math.max(rx, ry));
    if (rng() < 0.72) {
      grad.addColorStop(0, 'rgba(114, 74, 30, 0.48)');
      grad.addColorStop(1, 'rgba(114, 74, 30, 0)');
    } else {
      grad.addColorStop(0, 'rgba(161, 126, 77, 0.25)');
      grad.addColorStop(1, 'rgba(161, 126, 77, 0)');
    }
    aCtx.fillStyle = grad;
    aCtx.beginPath();
    aCtx.ellipse(x, y, rx, ry, rng() * Math.PI, 0, Math.PI * 2);
    aCtx.fill();
  }

  // Subtle horizontal knot scars / lenticels
  for (let i = 0; i < 90; i++) {
    const x = rng() * width;
    const y = rng() * height;
    const w = 4 + rng() * 16;
    aCtx.strokeStyle = 'rgba(22, 15, 10, 0.45)';
    aCtx.lineWidth = 1.2 + rng() * 1.8;
    aCtx.beginPath();
    aCtx.moveTo(x, y);
    aCtx.lineTo(x + w, y + (rng() - 0.5) * 4);
    aCtx.stroke();
  }

  const map = new THREE.CanvasTexture(albedoCanvas);
  map.colorSpace = THREE.SRGBColorSpace;
  map.wrapS = THREE.RepeatWrapping;
  map.wrapT = THREE.RepeatWrapping;
  map.anisotropy = maxAnisotropy;

  const bumpMap = new THREE.CanvasTexture(bumpCanvas);
  bumpMap.wrapS = THREE.RepeatWrapping;
  bumpMap.wrapT = THREE.RepeatWrapping;
  bumpMap.anisotropy = maxAnisotropy;

  const roughnessMap = new THREE.CanvasTexture(roughCanvas);
  roughnessMap.wrapS = THREE.RepeatWrapping;
  roughnessMap.wrapT = THREE.RepeatWrapping;
  roughnessMap.anisotropy = maxAnisotropy;

  return { map, bumpMap, roughnessMap };
}

                                 
                           
                               
 

export function createLeafTextures(maxAnisotropy        )                 {
  const size = 256;
  const rng = mulberry32(9912);

  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d') ;

  const bumpCanvas = document.createElement('canvas');
  bumpCanvas.width = size;
  bumpCanvas.height = size;
  const bCtx = bumpCanvas.getContext('2d') ;

  // Rich rainforest chlorophyll gradient
  const grad = ctx.createLinearGradient(0, 0, 0, size);
  grad.addColorStop(0, '#f5cf83');
  grad.addColorStop(0.55, '#dba64b');
  grad.addColorStop(1, '#aa6d2d');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);

  bCtx.fillStyle = '#7c7c7c';
  bCtx.fillRect(0, 0, size, size);

  // Subtle organic mottling
  for (let i = 0; i < 60; i++) {
    const x = rng() * size;
    const y = rng() * size;
    const r = 8 + rng() * 26;
    ctx.fillStyle = rng() > 0.5 ? 'rgba(230, 168, 69, 0.12)' : 'rgba(89, 47, 17, 0.14)';
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  }

  // Central midrib
  ctx.strokeStyle = 'rgba(255, 220, 147, 0.72)';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(size / 2, size);
  ctx.lineTo(size / 2, 10);
  ctx.stroke();

  bCtx.strokeStyle = '#d8d8d8';
  bCtx.lineWidth = 5;
  bCtx.beginPath();
  bCtx.moveTo(size / 2, size);
  bCtx.lineTo(size / 2, 10);
  bCtx.stroke();

  // Lateral veins
  for (let i = 1; i <= 8; i++) {
    const y = size - i * (size / 9.5);
    const span = Math.sin((i / 9) * Math.PI) * (size * 0.43);

    for (const dir of [-1, 1]) {
      ctx.strokeStyle = 'rgba(245, 197, 113, 0.45)';
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(size / 2, y);
      ctx.quadraticCurveTo(size / 2 + dir * span * 0.5, y - 8, size / 2 + dir * span, y - 22);
      ctx.stroke();

      bCtx.strokeStyle = '#b4b4b4';
      bCtx.lineWidth = 2;
      bCtx.beginPath();
      bCtx.moveTo(size / 2, y);
      bCtx.quadraticCurveTo(size / 2 + dir * span * 0.5, y - 8, size / 2 + dir * span, y - 22);
      bCtx.stroke();
    }
  }

  const map = new THREE.CanvasTexture(canvas);
  map.colorSpace = THREE.SRGBColorSpace;
  map.anisotropy = maxAnisotropy;

  const bumpMap = new THREE.CanvasTexture(bumpCanvas);
  bumpMap.anisotropy = maxAnisotropy;

  return { map, bumpMap };
}


export function createPaperTexture(maxAnisotropy        )                      {
  const size = 256;
  const rng = mulberry32(2044);
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d') ;

  ctx.fillStyle = '#ece5d5';
  ctx.fillRect(0, 0, size, size);

  for (let i = 0; i < 1800; i++) {
    const x = rng() * size;
    const y = rng() * size;
    const v = rng() > 0.5 ? 'rgba(255,252,245,0.22)' : 'rgba(145,132,108,0.08)';
    ctx.fillStyle = v;
    ctx.fillRect(x, y, 1.5, 1.5);
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.anisotropy = maxAnisotropy;
  return tex;
}

export function createMistParticleTexture()                      {
  const size = 64;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d') ;

  const grad = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
  grad.addColorStop(0, 'rgba(232, 244, 224, 0.9)');
  grad.addColorStop(0.35, 'rgba(210, 232, 200, 0.45)');
  grad.addColorStop(1, 'rgba(210, 232, 200, 0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export function createSunbeamTexture()                      {
  const width = 256;
  const height = 512;
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d') ;

  const hGrad = ctx.createLinearGradient(0, 0, width, 0);
  hGrad.addColorStop(0, 'rgba(220, 238, 204, 0)');
  hGrad.addColorStop(0.35, 'rgba(226, 242, 210, 0.22)');
  hGrad.addColorStop(0.5, 'rgba(240, 248, 224, 0.34)');
  hGrad.addColorStop(0.65, 'rgba(226, 242, 210, 0.22)');
  hGrad.addColorStop(1, 'rgba(220, 238, 204, 0)');

  ctx.fillStyle = hGrad;
  ctx.fillRect(0, 0, width, height);

  ctx.globalCompositeOperation = 'destination-in';
  const vGrad = ctx.createLinearGradient(0, 0, 0, height);
  vGrad.addColorStop(0, 'rgba(255,255,255,0.0)');
  vGrad.addColorStop(0.18, 'rgba(255,255,255,0.85)');
  vGrad.addColorStop(0.75, 'rgba(255,255,255,0.35)');
  vGrad.addColorStop(1, 'rgba(255,255,255,0)');
  ctx.fillStyle = vGrad;
  ctx.fillRect(0, 0, width, height);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export function createForestBackdropTexture(maxAnisotropy        )                      {
  const w = 1024;
  const h = 512;
  const rng = mulberry32(7331);
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d') ;

  // Misty rainforest depth gradient
  const sky = ctx.createLinearGradient(0, 0, 0, h);
  sky.addColorStop(0, '#132018');
  sky.addColorStop(0.32, '#283d2e');
  sky.addColorStop(0.65, '#3b5240');
  sky.addColorStop(1, '#18261c');
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, w, h);

  // Bright misty clearing glow upper-left to center
  const mistGlow = ctx.createRadialGradient(w * 0.34, h * 0.25, 20, w * 0.42, h * 0.42, w * 0.55);
  mistGlow.addColorStop(0, 'rgba(186, 209, 178, 0.38)');
  mistGlow.addColorStop(0.45, 'rgba(116, 146, 114, 0.18)');
  mistGlow.addColorStop(1, 'rgba(20, 34, 24, 0)');
  ctx.fillStyle = mistGlow;
  ctx.fillRect(0, 0, w, h);

  // Layered silhouette tree trunks & canopy foliage (far -> near)
  const layers = [
    { count: 28, color: 'rgba(30, 48, 36, 0.38)', trunkW: [10, 26], foliageAlpha: 0.28 },
    { count: 20, color: 'rgba(21, 35, 25, 0.56)', trunkW: [18, 42], foliageAlpha: 0.38 },
    { count: 12, color: 'rgba(14, 24, 17, 0.78)', trunkW: [28, 65], foliageAlpha: 0.52 },
  ];

  for (const layer of layers) {
    for (let i = 0; i < layer.count; i++) {
      const tx = rng() * w;
      const tw = layer.trunkW[0] + rng() * (layer.trunkW[1] - layer.trunkW[0]);
      ctx.fillStyle = layer.color;
      ctx.beginPath();
      ctx.moveTo(tx - tw * 0.7, h);
      ctx.quadraticCurveTo(tx + (rng() - 0.5) * 30, h * 0.5, tx - tw * 0.3, 0);
      ctx.lineTo(tx + tw * 0.3, 0);
      ctx.quadraticCurveTo(tx + tw * 0.4, h * 0.5, tx + tw * 0.7, h);
      ctx.closePath();
      ctx.fill();

      // Hanging vines & canopy clusters
      for (let f = 0; f < 5; f++) {
        const fx = tx + (rng() - 0.5) * 140;
        const fy = rng() * h * 0.58;
        const fr = 24 + rng() * 58;
        ctx.fillStyle = `rgba(18, 32, 21, ${layer.foliageAlpha})`;
        ctx.beginPath();
        ctx.ellipse(fx, fy, fr * 1.3, fr * 0.75, (rng() - 0.5) * 0.5, 0, Math.PI * 2);
        ctx.fill();
      }
    }
    // Soft mist band between layers
    const band = ctx.createLinearGradient(0, h * 0.3, 0, h);
    band.addColorStop(0, 'rgba(142, 166, 142, 0.08)');
    band.addColorStop(1, 'rgba(42, 62, 46, 0.16)');
    ctx.fillStyle = band;
    ctx.fillRect(0, 0, w, h);
  }

  // Foreground mossy trunk framing far left & far right edges
  ctx.fillStyle = '#111b13';
  ctx.beginPath();
  ctx.moveTo(0, h);
  ctx.lineTo(0, h * 0.1);
  ctx.quadraticCurveTo(85, h * 0.45, 130, h);
  ctx.closePath();
  ctx.fill();

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = maxAnisotropy;
  return tex;
}

// =============================================================================
// Procedural Botanical Engraving / Watercolor Illustration Painter (512x640)
// =============================================================================

function drawWatercolorWash(
  ctx                          ,
  w        ,
  h        ,
  topColor        ,
  midColor        ,
  botColor        ,
) {
  const g = ctx.createLinearGradient(0, 0, 0, h);
  g.addColorStop(0, topColor);
  g.addColorStop(0.55, midColor);
  g.addColorStop(1, botColor);
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, w, h);
}

function drawFernFrond(
  ctx                          ,
  x0        ,
  y0        ,
  angle        ,
  length        ,
  leafColor        ,
  veinColor        ,
  flip = 1,
) {
  ctx.save();
  ctx.translate(x0, y0);
  ctx.rotate(angle);

  // Rachis stem
  ctx.strokeStyle = veinColor;
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.quadraticCurveTo(length * 0.5, flip * length * 0.1, length, flip * length * 0.04);
  ctx.stroke();

  const pinnaeCount = 18;
  for (let i = 1; i <= pinnaeCount; i++) {
    const t = i / pinnaeCount;
    const px = length * t;
    const py = flip * length * 0.06 * Math.sin(t * Math.PI);
    const pLen = Math.sin(t * Math.PI * 0.92) * (length * 0.24) * (1 - t * 0.25);

    for (const side of [-1, 1]) {
      ctx.save();
      ctx.translate(px, py);
      ctx.rotate(side * (1.05 - t * 0.3));
      ctx.fillStyle = leafColor;
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.quadraticCurveTo(pLen * 0.5, -pLen * 0.22, pLen, 0);
      ctx.quadraticCurveTo(pLen * 0.5, pLen * 0.22, 0, 0);
      ctx.fill();
      ctx.restore();
    }
  }
  ctx.restore();
}

export function createBotanicalArtworkTexture(
  artworkId        ,
  maxAnisotropy        ,
)                      {
  const w = 512;
  const h = 640;
  const rng = mulberry32(
    artworkId.split('').reduce((acc, ch) => acc * 31 + ch.charCodeAt(0), 17),
  );
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d') ;

  if (artworkId === 'fern-fiddlehead') {
    // Centerpiece: Botanical Fiddlehead Fern Illustration on parchment
    drawWatercolorWash(ctx, w, h, '#ebe3cf', '#e3dac4', '#d6ccb4');

    // Radiating background fern fronds
    drawFernFrond(ctx, 130, 650, -1.15, 420, '#8d9b77', '#5a6345', 1);
    drawFernFrond(ctx, 70, 590, -0.78, 390, '#72825e', '#4c573c', -1);
    drawFernFrond(ctx, 210, 645, -1.36, 360, '#6a7c56', '#445036', 1);
    drawFernFrond(ctx, 35, 450, -0.42, 310, '#7d8c69', '#525c42', 1);
    drawFernFrond(ctx, 390, 645, -1.95, 340, '#8a9874', '#586246', -1);

    // Main Fiddlehead Stem rising from bottom-right and spiraling into center
    ctx.strokeStyle = '#4e5d2d';
    ctx.lineCap = 'round';
    const spiralPts                                             = [];
    // Stem base
    for (let i = 0; i <= 24; i++) {
      const t = i / 24;
      const sx = 355 - t * 65 + Math.sin(t * 2.5) * 28;
      const sy = 640 - t * 340;
      spiralPts.push({ x: sx, y: sy, r: 24 - t * 8 });
    }
    // Spiral coil
    const cx = 248;
    const cy = 228;
    for (let i = 1; i <= 56; i++) {
      const t = i / 56;
      const theta = -0.2 + t * Math.PI * 3.55;
      const rad = 112 * Math.pow(1 - t * 0.88, 1.05);
      const sx = cx + Math.cos(theta) * rad;
      const sy = cy - Math.sin(theta) * rad;
      spiralPts.push({ x: sx, y: sy, r: 16 * (1 - t * 0.72) });
    }

    // Draw warm shaded stem body
    for (let i = 0; i < spiralPts.length - 1; i++) {
      const p0 = spiralPts[i];
      const p1 = spiralPts[i + 1];
      const grad = ctx.createLinearGradient(p0.x - p0.r, p0.y, p0.x + p0.r, p0.y);
      grad.addColorStop(0, '#96a856');
      grad.addColorStop(0.55, '#6d7f37');
      grad.addColorStop(1, '#58442f');
      ctx.strokeStyle = grad;
      ctx.lineWidth = p0.r * 2;
      ctx.beginPath();
      ctx.moveTo(p0.x, p0.y);
      ctx.lineTo(p1.x, p1.y);
      ctx.stroke();
    }

    // Curled leaf scales / pinnae tufts along the spiral
    for (let i = 10; i < spiralPts.length - 2; i += 2) {
      const p = spiralPts[i];
      const next = spiralPts[i + 1];
      const ang = Math.atan2(next.y - p.y, next.x - p.x);
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(ang - 0.6);
      ctx.fillStyle = i % 4 === 0 ? '#8a9d4a' : '#5e7330';
      ctx.strokeStyle = '#384220';
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.ellipse(0, -p.r * 0.9, p.r * 0.7, p.r * 0.36, 0.4, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.restore();
    }

    // Fine botanical ink hatching & brown chaff scales on lower stem
    for (let i = 0; i < 65; i++) {
      const idx = Math.floor(rng() * 34);
      const p = spiralPts[idx];
      ctx.strokeStyle = 'rgba(72, 46, 26, 0.65)';
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.moveTo(p.x + (rng() - 0.5) * p.r, p.y + (rng() - 0.5) * 16);
      ctx.lineTo(p.x + (rng() - 0.5) * p.r * 1.8, p.y - 12 - rng() * 14);
      ctx.stroke();
    }
  } else if (artworkId === 'waterfall') {
    drawWatercolorWash(ctx, w, h, '#c8d6cd', '#8da095', '#344139');
    // Distant misty mountain cliffs
    ctx.fillStyle = '#516358';
    ctx.beginPath();
    ctx.moveTo(0, 260);
    ctx.lineTo(180, 90);
    ctx.lineTo(310, 175);
    ctx.lineTo(512, 60);
    ctx.lineTo(512, 640);
    ctx.lineTo(0, 640);
    ctx.closePath();
    ctx.fill();

    // Dark wet basalt cliff faces framing waterfall
    ctx.fillStyle = '#2d3733';
    ctx.beginPath();
    ctx.moveTo(0, 140);
    ctx.lineTo(205, 195);
    ctx.lineTo(170, 520);
    ctx.lineTo(0, 640);
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = '#36423b';
    ctx.beginPath();
    ctx.moveTo(512, 110);
    ctx.lineTo(315, 170);
    ctx.lineTo(360, 560);
    ctx.lineTo(512, 640);
    ctx.closePath();
    ctx.fill();

    // Multi-tiered cascading water ribbons
    for (let i = 0; i < 16; i++) {
      const x = 195 + rng() * 125;
      ctx.strokeStyle = i % 2 === 0 ? 'rgba(235, 244, 242, 0.78)' : 'rgba(182, 208, 206, 0.55)';
      ctx.lineWidth = 4 + rng() * 11;
      ctx.beginPath();
      ctx.moveTo(x, 165);
      ctx.bezierCurveTo(x - 14, 300, x + 22, 430, x + (rng() - 0.5) * 45, 585);
      ctx.stroke();
    }

    // Mist plume at base
    const spray = ctx.createRadialGradient(255, 540, 20, 255, 540, 210);
    spray.addColorStop(0, 'rgba(236, 244, 240, 0.85)');
    spray.addColorStop(1, 'rgba(236, 244, 240, 0)');
    ctx.fillStyle = spray;
    ctx.fillRect(0, 340, w, 300);

    // Foreground cliff foliage
    drawFernFrond(ctx, -10, 580, -0.7, 210, '#2a3b27', '#1c2719', 1);
    drawFernFrond(ctx, 520, 570, -2.4, 220, '#2a3b27', '#1c2719', -1);
  } else if (artworkId === 'buttress-roots') {
    drawWatercolorWash(ctx, w, h, '#99a88d', '#6e7c5f', '#352c20');

    // Misty background forest trunks
    for (let i = 0; i < 10; i++) {
      const tx = i * 58 + rng() * 25;
      ctx.fillStyle = 'rgba(42, 54, 36, 0.45)';
      ctx.fillRect(tx, 0, 12 + rng() * 18, 420);
    }

    // Massive gnarled buttress root tree
    ctx.fillStyle = '#473626';
    ctx.beginPath();
    ctx.moveTo(195, 0);
    ctx.lineTo(325, 0);
    ctx.quadraticCurveTo(350, 280, 485, 560);
    ctx.lineTo(395, 595);
    ctx.quadraticCurveTo(285, 420, 265, 360);
    ctx.quadraticCurveTo(215, 450, 150, 610);
    ctx.lineTo(40, 585);
    ctx.quadraticCurveTo(170, 310, 195, 0);
    ctx.closePath();
    ctx.fill();

    // Sinuous root ridges & bark shading
    for (let i = 0; i < 18; i++) {
      const sx = 200 + rng() * 120;
      const ex = 40 + rng() * 440;
      ctx.strokeStyle = i % 2 === 0 ? '#2b1f14' : '#6e543b';
      ctx.lineWidth = 4 + rng() * 9;
      ctx.beginPath();
      ctx.moveTo(sx, 80 + rng() * 140);
      ctx.bezierCurveTo(
        sx + (ex - sx) * 0.3,
        320,
        ex - (ex - sx) * 0.2,
        460,
        ex,
        595 + rng() * 35,
      );
      ctx.stroke();
    }

    // Moss patches on root floor
    for (let i = 0; i < 24; i++) {
      ctx.fillStyle = 'rgba(84, 108, 52, 0.52)';
      ctx.beginPath();
      ctx.ellipse(rng() * w, 460 + rng() * 170, 22 + rng() * 40, 10 + rng() * 16, 0, 0, Math.PI * 2);
      ctx.fill();
    }
  } else if (artworkId === 'canopy-giant') {
    drawWatercolorWash(ctx, w, h, '#dfe5d8', '#b5c4b2', '#4c5f48');
    // Rolling misty jungle ridges
    for (let layer = 0; layer < 4; layer++) {
      const baseY = 320 + layer * 72;
      ctx.fillStyle = `rgba(${56 - layer * 10}, ${76 - layer * 10}, ${54 - layer * 8}, 0.72)`;
      ctx.beginPath();
      ctx.moveTo(0, h);
      for (let x = 0; x <= w; x += 24) {
        ctx.lineTo(x, baseY + Math.sin(x * 0.015 + layer * 1.4) * 24 + (rng() - 0.5) * 10);
      }
      ctx.lineTo(w, h);
      ctx.closePath();
      ctx.fill();
    }
    // Tall emergent rainforest tree silhouette
    ctx.fillStyle = '#363225';
    ctx.beginPath();
    ctx.moveTo(238, 610);
    ctx.lineTo(246, 175);
    ctx.lineTo(268, 175);
    ctx.lineTo(286, 610);
    ctx.closePath();
    ctx.fill();

    // Spreading canopy boughs
    const boughs = [
      [255, 190, 120, 125],
      [258, 175, 255, 95],
      [262, 195, 395, 130],
      [252, 235, 145, 200],
      [265, 235, 375, 205],
    ];
    ctx.strokeStyle = '#3b3526';
    ctx.lineWidth = 7;
    for (const [x1, y1, x2, y2] of boughs) {
      ctx.beginPath();
      ctx.moveTo(x1, y1);
      ctx.quadraticCurveTo((x1 + x2) / 2, y1 - 24, x2, y2);
      ctx.stroke();

      for (let k = 0; k < 14; k++) {
        ctx.fillStyle = k % 2 === 0 ? '#4d613a' : '#334628';
        ctx.beginPath();
        ctx.ellipse(
          x2 + (rng() - 0.5) * 110,
          y2 + (rng() - 0.5) * 44,
          18 + rng() * 24,
          10 + rng() * 14,
          0,
          0,
          Math.PI * 2,
        );
        ctx.fill();
      }
    }
  } else if (artworkId === 'winding-river') {
    drawWatercolorWash(ctx, w, h, '#d7dfd4', '#8ea391', '#2c4230');
    // Distant mountain rim
    ctx.fillStyle = '#758b7c';
    ctx.beginPath();
    ctx.moveTo(0, 180);
    ctx.quadraticCurveTo(160, 110, 310, 155);
    ctx.quadraticCurveTo(420, 175, 512, 130);
    ctx.lineTo(512, 640);
    ctx.lineTo(0, 640);
    ctx.closePath();
    ctx.fill();

    // Jungle carpet
    ctx.fillStyle = '#334b34';
    ctx.fillRect(0, 195, w, h - 195);

    // Serpentine river ribbon reflecting misty sky
    ctx.strokeStyle = '#cfdcd6';
    ctx.lineCap = 'round';
    ctx.lineWidth = 44;
    ctx.beginPath();
    ctx.moveTo(315, 200);
    ctx.bezierCurveTo(130, 260, 440, 360, 210, 470);
    ctx.bezierCurveTo(95, 525, 260, 580, 370, 650);
    ctx.stroke();

    ctx.strokeStyle = '#8fa8a2';
    ctx.lineWidth = 22;
    ctx.stroke();

    // Textured canopy treetops flanking riverbanks
    for (let i = 0; i < 160; i++) {
      const cx = rng() * w;
      const cy = 200 + rng() * 440;
      ctx.fillStyle = rng() > 0.4 ? 'rgba(34, 56, 34, 0.72)' : 'rgba(68, 92, 54, 0.6)';
      ctx.beginPath();
      ctx.arc(cx, cy, 8 + rng() * 18, 0, Math.PI * 2);
      ctx.fill();
    }
  } else if (artworkId === 'hornbill') {
    drawWatercolorWash(ctx, w, h, '#e3dfd0', '#bdcbb8', '#52654c');
    // Mossy branch
    ctx.strokeStyle = '#483929';
    ctx.lineWidth = 22;
    ctx.beginPath();
    ctx.moveTo(-10, 440);
    ctx.quadraticCurveTo(250, 390, 520, 465);
    ctx.stroke();
    // Stylized botanical bird silhouette + crest
    ctx.fillStyle = '#202624';
    ctx.beginPath();
    ctx.ellipse(245, 315, 52, 84, -0.2, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.arc(242, 222, 34, 0, Math.PI * 2);
    ctx.fill();
    // Tail feathers
    ctx.beginPath();
    ctx.moveTo(220, 380);
    ctx.lineTo(155, 560);
    ctx.lineTo(235, 560);
    ctx.closePath();
    ctx.fill();
    // Ivory & ochre curved beak + casque
    ctx.fillStyle = '#d49a48';
    ctx.beginPath();
    ctx.moveTo(265, 200);
    ctx.quadraticCurveTo(375, 195, 415, 255);
    ctx.quadraticCurveTo(335, 245, 265, 240);
    ctx.closePath();
    ctx.fill();
    drawFernFrond(ctx, 20, 620, -1.0, 260, '#4d643b', '#304024', 1);
  } else if (artworkId === 'tree-frog') {
    drawWatercolorWash(ctx, w, h, '#dae2ce', '#9cb58e', '#3c5734');
    // Large botanical philodendron leaf
    ctx.fillStyle = '#4d733e';
    ctx.beginPath();
    ctx.moveTo(80, 540);
    ctx.quadraticCurveTo(110, 170, 370, 120);
    ctx.quadraticCurveTo(430, 380, 230, 570);
    ctx.closePath();
    ctx.fill();
    // Tree frog silhouette
    ctx.fillStyle = '#8cb64b';
    ctx.beginPath();
    ctx.ellipse(255, 330, 62, 45, -0.45, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#c85a32';
    ctx.beginPath();
    ctx.arc(298, 300, 12, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#181a16';
    ctx.beginPath();
    ctx.ellipse(298, 300, 3, 8, 0, 0, Math.PI * 2);
    ctx.fill();
  } else if (artworkId === 'atlas-moth') {
    drawWatercolorWash(ctx, w, h, '#ece4d0', '#dfd4ba', '#cabda0');
    // Ornate symmetrical moth wings
    for (const dir of [-1, 1]) {
      ctx.save();
      ctx.translate(256, 300);
      ctx.scale(dir, 1);
      ctx.fillStyle = '#9c5c34';
      ctx.beginPath();
      ctx.moveTo(14, -20);
      ctx.bezierCurveTo(120, -160, 225, -140, 200, -10);
      ctx.bezierCurveTo(185, 45, 110, 60, 16, 40);
      ctx.closePath();
      ctx.fill();

      ctx.fillStyle = '#b47442';
      ctx.beginPath();
      ctx.moveTo(14, 30);
      ctx.bezierCurveTo(140, 40, 155, 175, 65, 185);
      ctx.bezierCurveTo(25, 185, 15, 100, 12, 55);
      ctx.closePath();
      ctx.fill();

      // Translucent wing window
      ctx.fillStyle = '#ede3cf';
      ctx.beginPath();
      ctx.moveTo(82, -32);
      ctx.lineTo(125, -46);
      ctx.lineTo(106, 2);
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    }
    ctx.fillStyle = '#4e3522';
    ctx.beginPath();
    ctx.ellipse(256, 320, 18, 72, 0, 0, Math.PI * 2);
    ctx.fill();
  } else if (artworkId === 'orchid-epiphyte') {
    drawWatercolorWash(ctx, w, h, '#ebe4d4', '#d8d2be', '#92987e');
    // Gnarled bark corner
    ctx.fillStyle = '#4d3a28';
    ctx.beginPath();
    ctx.moveTo(0, 260);
    ctx.quadraticCurveTo(160, 380, 190, 640);
    ctx.lineTo(0, 640);
    ctx.closePath();
    ctx.fill();
    // Arching orchid stem & blooms
    ctx.strokeStyle = '#556d3c';
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.moveTo(125, 430);
    ctx.quadraticCurveTo(260, 160, 415, 210);
    ctx.stroke();

    const blooms = [
      [230, 265, 38],
      [315, 208, 44],
      [395, 215, 34],
    ];
    for (const [bx, by, br] of blooms) {
      for (let p = 0; p < 5; p++) {
        const a = (p / 5) * Math.PI * 2 - Math.PI / 2;
        ctx.fillStyle = p % 2 === 0 ? '#f6efe2' : '#e6d8be';
        ctx.beginPath();
        ctx.ellipse(
          bx + Math.cos(a) * br * 0.55,
          by + Math.sin(a) * br * 0.55,
          br * 0.55,
          br * 0.25,
          a,
          0,
          Math.PI * 2,
        );
        ctx.fill();
      }
      ctx.fillStyle = '#8b4d5a';
      ctx.beginPath();
      ctx.arc(bx, by + 6, br * 0.22, 0, Math.PI * 2);
      ctx.fill();
    }
  } else {
    // beetle-stag
    drawWatercolorWash(ctx, w, h, '#e8e2cf', '#d5ceb7', '#899270');
    ctx.fillStyle = '#2d4732';
    ctx.beginPath();
    ctx.ellipse(256, 355, 68, 108, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#4f7344';
    ctx.beginPath();
    ctx.ellipse(238, 355, 24, 92, 0, 0, Math.PI * 2);
    ctx.fill();
    // Mandibles
    ctx.strokeStyle = '#1f2b22';
    ctx.lineWidth = 10;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(232, 235);
    ctx.quadraticCurveTo(205, 165, 240, 145);
    ctx.moveTo(280, 235);
    ctx.quadraticCurveTo(307, 165, 272, 145);
    ctx.stroke();
  }

  // Subtle vintage engraving vignette & paper tooth border inside artwork
  const vig = ctx.createRadialGradient(w / 2, h / 2, w * 0.28, w / 2, h / 2, w * 0.78);
  vig.addColorStop(0, 'rgba(0,0,0,0)');
  vig.addColorStop(1, 'rgba(34, 28, 18, 0.22)');
  ctx.fillStyle = vig;
  ctx.fillRect(0, 0, w, h);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = maxAnisotropy;
  return tex;
}
