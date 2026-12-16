# VNR202 – Chuyên đề phòng, chống tham nhũng, tiêu cực

Website thuyết trình tương tác theo thao tác cuộn, dùng React, TypeScript, Vite và Three.js.

## Chạy dự án

Yêu cầu Node.js hỗ trợ Vite 8.

```sh
npm ci
npm run dev
```

Mở địa chỉ Vite hiển thị trong terminal. Thêm `?q=0` để cố định chất lượng dựng hình cao nhất.

```sh
npm run build
npm run lint
```

Bản build nằm trong `dist/` và cần được phục vụ qua HTTP(S).

## Nội dung hiện có

- Giới thiệu chuyên đề trong không gian bảo tàng, chuyển cảnh cháy theo scroll.
- Slide 1: khái niệm tham nhũng và đầy đủ ba dấu hiệu nhận diện.
- Slide 2: tiêu đề nền đen, nhận diện tiêu cực, chuyển từ ảnh tiền sang ảnh bị còng, song sắt đóng và giữ khung cuối.
- Timeline cho biết nội dung đang xem và cho phép nhảy giữa các phần.

Slide 3: ba nhóm hành vi tham nhũng, chuyển theo cuộn; nhóm 1 dùng ảnh vụ Việt Á, nhóm 2 dùng ảnh vụ Sài Gòn Đại Ninh, nhóm 3 chỉ có chữ. Nguồn ảnh được dẫn trực tiếp trên slide. Phần kết vẫn sử dụng nội dung mẫu Course of Empire.

## Chỉnh nội dung và hình ảnh

- `src/App.tsx`: chữ trên slide và các lớp giao diện.
- `public/js/hero3d.js`: timeline, hiệu ứng, chuyển cảnh và nguồn ảnh.
- `public/js/content3d.js`: nội dung, metadata và phạm vi các cảnh.
- `public/css/custom-intro.css`: giao diện tiếng Việt, kiểu chữ, timeline và song sắt.
- `public/assets/custom/`: ảnh trình chiếu; các file `*-enhanced.png` được làm rõ bằng AI và có chi tiết tái tạo. Bản ảnh gốc được giữ riêng.
- `public/assets/film/`: dữ liệu khung hình WebP trong container `.bin` của demo gốc, không phải MP4.

`node_modules/` và `dist/` không được đưa vào Git. Source và tài nguyên tĩnh cần thiết được lưu trong repo.
