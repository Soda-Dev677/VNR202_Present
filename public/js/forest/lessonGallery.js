import * as THREE from '../vendor/three.module.min.js';
import { GROUP_SLIDES } from '../group15-data.js?v=2';
const sources = [{"id": "independence", "source": "https://commons.wikimedia.org/wiki/File:Hanoi194500.jpg", "credit": "Lễ Độc lập tại Ba Đình, 1945 · Wikimedia Commons, phạm vi công cộng"}, {"id": "people", "source": "https://bvhttdl.gov.vn/cham-lo-doi-song-nhan-dan-theo-tu-tuong-ho-chi-minh-trong-giai-doan-hien-nay-20200518125929207.htm", "credit": "Bác Hồ với nông dân · Cổng thông tin Bộ VHTTDL"}, {"id": "unity", "source": "https://congthuong.vn/dai-doan-ket-toan-dan-dong-luc-lam-nen-suc-manh-viet-nam-282148.html", "credit": "Bác Hồ với đồng bào các dân tộc · Báo Công Thương"}, {"id": "international", "source": "https://en.baochinhphu.vn/viet-nams-contributions-to-un-after-nearly-50-years-of-membership-111260918161439921.htm", "credit": "Lực lượng Việt Nam tham gia gìn giữ hòa bình · Báo Chính phủ"}, {"id": "leadership", "source": "https://znews.vn/toan-canh-phien-khai-mac-dai-hoi-xiv-cua-dang-post1621144.html", "credit": "Toàn cảnh Đại hội XIV · Znews"}];
const cards = GROUP_SLIDES.find(slide => slide.id === 'historic-lessons').cards;
export const LESSONS = cards.map((card, index) => ({ ...sources[index], title: card.title, text: card.body, page: 'historic-lessons', image: `assets/custom/lessons/${sources[index].id}.jpg` }));

export async function loadLessonArtwork(card, lesson, index, anisotropy) {
  const photo = new Image();
  photo.src = lesson.image;
  await photo.decode();
  await Promise.all([
    document.fonts.load('400 64px "Be Vietnam Pro"'),
    document.fonts.load('600 80px "Be Vietnam Pro"'),
  ]);
  const canvas = document.createElement('canvas');
  canvas.width = 1200; canvas.height = 1440;
  const ctx = canvas.getContext('2d');
  const margin = 72, contentWidth = canvas.width - margin * 2;
  ctx.fillStyle = '#eadcb8'; ctx.fillRect(0, 0, canvas.width, canvas.height);
  ctx.textBaseline = 'top';
  ctx.fillStyle = '#66533b';
  ctx.font = '400 32px "Be Vietnam Pro", Arial';
  ctx.fillText(`BÀI HỌC 0${index + 1}`, margin, 38);
  ctx.textAlign = 'right';
  ctx.fillText(`${String(index + 1).padStart(2, '0')} / 05`, canvas.width - margin, 38);
  ctx.textAlign = 'left';
  const photoY = 100, photoHeight = 560;
  const scale = Math.max(contentWidth / photo.naturalWidth, photoHeight / photo.naturalHeight);
  ctx.save(); ctx.beginPath(); ctx.rect(margin, photoY, contentWidth, photoHeight); ctx.clip();
  ctx.filter = 'sepia(0.16) saturate(0.85)';
  ctx.drawImage(photo, margin + (contentWidth - photo.naturalWidth * scale) / 2, photoY + (photoHeight - photo.naturalHeight * scale) / 2, photo.naturalWidth * scale, photo.naturalHeight * scale);
  ctx.restore();
  function drawText(text, y, lineHeight) {
    let line = '';
    for (const word of text.split(/\s+/)) {
      const next = line ? `${line} ${word}` : word;
      if (ctx.measureText(next).width > contentWidth && line) {
        ctx.fillText(line, margin, y);
        line = word;
        y += lineHeight;
      } else line = next;
    }
    ctx.fillText(line, margin, y);
    return y + lineHeight;
  }
  ctx.fillStyle = '#36291c'; ctx.font = '600 80px "Be Vietnam Pro", Arial';
  const titleBottom = drawText(lesson.title, 712, 100);
  ctx.font = '400 64px "Be Vietnam Pro", Arial';
  drawText(lesson.text, titleBottom + 32, 88);
  ctx.fillStyle = '#776247'; ctx.fillRect(margin, 1270, contentWidth, 1);
  ctx.font = '400 30px "Be Vietnam Pro", Arial';
  drawText(lesson.credit, 1300, 42);
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace; texture.anisotropy = anisotropy;
  texture.minFilter = THREE.LinearFilter;
  texture.generateMipmaps = false;
  // Printed text keeps its contrast under the warm forest lighting.
  card.artMaterial.toneMapped = false;
  card.artMaterial.map = texture; card.artMaterial.needsUpdate = true;
  card.spec = { ...card.spec, title: lesson.title };
}
