import fs from 'node:fs';
import path from 'node:path';

const imageDir = path.resolve('tmp/pdfs/jpeg');
const outputDir = path.resolve('output/pdf');
fs.mkdirSync(outputDir, { recursive: true });
const files = fs.readdirSync(imageDir).filter(f => f.endsWith('.jpg')).sort();
if (files.length !== 33) throw new Error(`Expected 33 pages, got ${files.length}`);
const titles = [
  'Giới thiệu chuyên đề', 'Tham nhũng là gì?', 'Ba dấu hiệu nhận diện cốt lõi',
  'Mở rộng khái niệm – Nhận diện tiêu cực', 'Bản chất và mối quan hệ tiêu cực',
  'Kiểm soát quyền lực', 'Nhóm 1 – Chiếm đoạt và trục lợi trực tiếp',
  'Nhóm 2 – Lạm quyền trong công vụ', 'Nhóm 3 – Nhũng nhiễu và bao che',
  'Nguyên nhân khách quan', 'Nguyên nhân chủ quan', 'Cây rễ – Chọn phần',
  'Phần 2 – Tác hại và nhiệm vụ phòng, chống tham nhũng, tiêu cực',
  'Ba phương diện tổn hại', 'Phòng ngừa và xử lý', 'Kiên quyết, kiên trì',
  'Phần 3 – Những thắng lợi vĩ đại của cách mạng Việt Nam',
  'Những dấu mốc lịch sử', 'Toàn cảnh năm bài học lớn',
  'Bài học 1 – Độc lập dân tộc và CNXH', 'Bài học 2 – Lấy dân làm gốc',
  'Bài học 3 – Đại đoàn kết', 'Bài học 4 – Kết hợp sức mạnh',
  'Bài học 5 – Sự lãnh đạo của Đảng', 'Từ thực tiễn cách mạng',
  'Giữ vững thành quả, mở đường tương lai',
  'Từ bài học lịch sử đến trách nhiệm hôm nay',
  'Phần 4 – Những bài học lớn và liên hệ hiện nay',
  'Bài học ở mức độ quản trị quốc gia', 'Văn hóa và giám sát cộng đồng',
  'Đạo đức và tự tu dưỡng', 'Trách nhiệm sinh viên', 'Cảm ơn',
];
const width = 1152, height = 648;
const objects = new Map();
const firstPage = 5;
const firstBookmark = firstPage + files.length * 3;
function unicode(text) {
  return '<FEFF' + Buffer.from(text, 'utf16le').swap16().toString('hex').toUpperCase() + '>';
}
function stream(dict, data) {
  return Buffer.concat([Buffer.from(`<< ${dict} /Length ${data.length} >>\nstream\n`), data, Buffer.from('\nendstream')]);
}
objects.set(1, `<< /Type /Catalog /Pages 2 0 R /Outlines 4 0 R /PageLayout /SinglePage /PageMode /UseOutlines /ViewerPreferences << /FitWindow true >> >>`);
objects.set(2, `<< /Type /Pages /Count ${files.length} /Kids [${files.map((_, i) => `${firstPage + i * 3} 0 R`).join(' ')}] >>`);
objects.set(3, `<< /Title ${unicode('VNR202 – Toàn bộ slide thuyết trình')} /Subject ${unicode('33 trang chụp trực tiếp từ bản trình bày, gồm 28 slide và 5 ảnh cận bài học')} /Creator (VNR202 slide capture) >>`);
objects.set(4, `<< /Type /Outlines /First ${firstBookmark} 0 R /Last ${firstBookmark + files.length - 1} 0 R /Count ${files.length} >>`);
files.forEach((file, i) => {
  const pageId = firstPage + i * 3;
  const imageId = pageId + 1, contentId = pageId + 2;
  const bytes = fs.readFileSync(path.join(imageDir, file));
  objects.set(pageId, `<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${width} ${height}] /Resources << /XObject << /Slide ${imageId} 0 R >> >> /Contents ${contentId} 0 R >>`);
  objects.set(imageId, stream('/Type /XObject /Subtype /Image /Width 1536 /Height 864 /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode', bytes));
  objects.set(contentId, stream('', Buffer.from(`q\n${width} 0 0 ${height} 0 0 cm\n/Slide Do\nQ\n`)));
  const markId = firstBookmark + i;
  objects.set(markId, `<< /Title ${unicode(`${String(i + 1).padStart(2, '0')}. ${titles[i]}`)} /Parent 4 0 R ${i ? `/Prev ${markId - 1} 0 R ` : ''}${i < files.length - 1 ? `/Next ${markId + 1} 0 R ` : ''}/Dest [${pageId} 0 R /Fit] >>`);
});
const chunks = [Buffer.from('%PDF-1.7\n%\xE2\xE3\xCF\xD3\n', 'latin1')];
let length = chunks[0].length;
const offsets = [0];
function append(data) { const b = Buffer.isBuffer(data) ? data : Buffer.from(data); chunks.push(b); length += b.length; }
for (let id = 1; id <= objects.size; id++) {
  offsets[id] = length;
  append(`${id} 0 obj\n`); append(objects.get(id)); append('\nendobj\n');
}
const xref = length;
append(`xref\n0 ${offsets.length}\n0000000000 65535 f \n`);
for (let id = 1; id < offsets.length; id++) append(`${String(offsets[id]).padStart(10, '0')} 00000 n \n`);
append(`trailer\n<< /Size ${offsets.length} /Root 1 0 R /Info 3 0 R >>\nstartxref\n${xref}\n%%EOF\n`);
const destination = path.join(outputDir, 'VNR202_Toan_bo_slides.pdf');
fs.writeFileSync(destination, Buffer.concat(chunks));
fs.writeFileSync(path.join(outputDir, 'VNR202_slide_manifest.json'), JSON.stringify(files.map((file, i) => ({ page: i + 1, title: titles[i], capture: file })), null, 2));
console.log(JSON.stringify({ file: destination, pages: files.length, bytes: fs.statSync(destination).size }));
