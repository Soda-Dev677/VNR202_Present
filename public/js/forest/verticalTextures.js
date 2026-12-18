import * as THREE from '../vendor/three.module.min.js';
export { createBotanicalArtworkTexture } from './textures.js';

export function createVerticalSectionBorderTexture(index, title, caption, anisotropy) {
  const canvas = document.createElement('canvas');
  canvas.width = 1024;
  canvas.height = 320;
  const ctx = canvas.getContext('2d');
  ctx.fillStyle = '#eadcb8';
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  ctx.fillStyle = '#36291c';
  ctx.font = '600 54px "Be Vietnam Pro", Arial';
  ctx.fillText(`${index} · ${title}`, 12, 80);
  ctx.font = '400 30px "Be Vietnam Pro", Arial';
  ctx.fillText(caption, 12, 150);
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = anisotropy;
  return texture;
}
