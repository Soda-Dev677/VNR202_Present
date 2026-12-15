/* The Course of Empire, 3D version — texts and their places on the timeline.
   Everything a non-developer may want to edit lives in this file.

   `at(id, sec)` is a moment: `sec` seconds into the part called `id`. The parts are
   hero · in (the flight to the frame) · ch1 · ch2 · ch3 · out (back into the hall, now in ruins) · finale · return.
   Seconds are seconds of film, so a text that starts at at('ch2', 5.9) appears on the frame 5.9 s into chapter II. */
export function buildContent(at, end) {
  /* ---- Chapters (card, rail, overlay) ---- */
  const CHAPTERS = [
    {
      start: at('ch1'), end: at('ch2'),
      cardCaption: 'Khái niệm & 3 dấu hiệu nhận diện',
      thumb: 'assets/custom/khai-niem-tham-nhung.jpg',
      overlay: {
        year: 'Slide 1',
        title: 'Khái niệm & 3 dấu hiệu nhận diện',
        label: ['Phòng, chống tham nhũng, tiêu cực'],
        image: 'assets/custom/khai-niem-tham-nhung.jpg',
        alt: 'Phiên họp Ban Chỉ đạo Trung ương về phòng, chống tham nhũng, tiêu cực',
        text: [
          'Tham nhũng là hành vi của người có chức vụ, quyền hạn đã lợi dụng chức vụ, quyền hạn đó vì vụ lợi.',
          'Chủ thể thực hiện: Phải là người có chức vụ, quyền hạn (cán bộ, công chức, viên chức hoặc người được giao thực hiện nhiệm vụ công vụ).',
          'Phương thức thực hiện: Lợi dụng, lạm dụng quyền lực được giao làm trái quy định của pháp luật.',
          'Động cơ, mục đích: Nhằm thu lợi ích vật chất hoặc lợi ích phi vật chất bất chính cho bản thân, gia đình hoặc nhóm lợi ích.',
          'Ảnh minh họa hoạt động phòng, chống tham nhũng, tiêu cực; không quy kết người trong ảnh có hành vi tham nhũng.',
        ],
      },
    },
    {
      start: at('ch2'), end: at('ch3'),
      cardCaption: 'Slide 2 · Nhận diện tiêu cực',
      thumb: 'assets/custom/tieu-cuc.png',
      overlay: {
        year: 'Slide 2',
        title: 'Mở rộng khái niệm – Nhận diện “Tiêu cực”',
        label: ['Phòng, chống tham nhũng, tiêu cực'],
        image: 'assets/custom/tieu-cuc.png',
        alt: 'Ảnh tư liệu phiên tòa do người dùng cung cấp',
        text: [
          'Vì sao bổ sung “Tiêu cực” (từ Đại hội XIII – 2021)? Bao quát cả các hành vi suy thoái chưa đến mức xử lý hình sự nhưng làm hỏng bộ máy.',
          'Bản chất của tiêu cực: Suy thoái tư tưởng chính trị, đạo đức, lối sống (chủ nghĩa cá nhân, cơ hội, thực dụng, bè phái, chạy chức, chạy quyền).',
          'Mối quan hệ: Tiêu cực là “mảnh đất màu mỡ” → Tham nhũng là đỉnh điểm → Gắn liền với chống lãng phí.',
        ],
      },
    },
    {
      start: at('ch3'), end: at('out'),
      cardCaption: 'V/V, Desolation, 1836',
      thumb: 'assets/paintings/desolation-thumb.webp',
      overlay: {
        year: '1836',
        title: 'Desolation',
        label: ['Oil on canvas', '100,3 × 161,2 cm', 'The New York Historical, New York'],
        image: 'assets/paintings/desolation.webp',
        alt: 'Desolation by Thomas Cole: overgrown ruins under a rising moon.',
        text: [
          'Sunset, with the moon already up. The people are gone. One ivy-wrapped column still stands, with a heron’s nest on its capital.',
          'The last canvas, and the only one without a human figure. The crag from the first picture is still there, unchanged.',
        ],
      },
    },
  ];

  /* Card is hidden while the camera is between paintings. */
  const CARD_RANGES = [
    [at('ch1', 1.3), at('ch1', 11.8)],
    [at('ch2', 1.3), at('ch2', 8.9)],
    [at('ch3', 5.6), at('ch3', 9.6)],
  ];

  /* Rail is visible from the first painting to the way out. */
  const RAIL_RANGE = [at('ch1', 0.35), at('out', 0.4)];

  /* ---- Scenes (texts over the film) ----
     type 'title'  : small label + big title bottom left, paragraph on the right
     type 'center' : one line in the middle of the screen
     width         : paragraph width in design pixels (1440 grid): 244, the width of the painting card it stands under
     phoneWidth    : its width on a phone (390 grid), where every paragraph sits in the middle of the screen
     <br class="wide"> in a title breaks the line on a computer only */
  const SCENES = [
    {
      id: 'hero', type: 'title', ranges: [[0, at('in', 1.6)], [at('return', 4.84), end + 1]],   // also on at the very end, so the wrap to the top changes nothing
      label: 'Chuyên đề', title: 'Phòng, chống tham nhũng, tiêu cực – nhiệm vụ cấp bách trong xây dựng, chỉnh đốn Đảng; nhìn lại những thắng lợi vĩ đại và bài học lớn của cách mạng Việt Nam dưới sự lãnh đạo của Đảng.',
      body: '', width: 244, phoneWidth: 220,
    },
    {
      id: 'ch1', type: 'title', range: [at('ch1', 1.3), at('ch1', 3.8)],
      label: 'Thomas Cole, 1835–36', title: 'The Consummation<br>of Empire',
      body: 'Marble to the horizon. Fleets in the harbour. A city that has everything, and believes it always will.', width: 244, phoneWidth: 308,
    },
    {
      id: 'conqueror', type: 'title', range: [at('ch1', 4.9), at('ch1', 7.3)],
      label: 'Thomas Cole, 1835–36', title: 'The conqueror',
      body: 'He crosses the bridge robed in red, in a chariot drawn by an elephant. Nobody in the crowd is looking at the sky.', width: 244, phoneWidth: 308,
    },
    { id: 'sky', type: 'center', range: [at('ch1', 12.5), at('ch2', 0.5)], text: 'Then the sky changes.', phoneWidth: 308 },
    {
      id: 'ch2', type: 'title', range: [at('ch2', 1.3), at('ch2', 4.3)],
      label: 'Thomas Cole, 1836', title: 'Destruction',
      body: 'Same harbour. Same bridge. An enemy fleet is inside the walls, and the bridge gives way under the people fleeing across it.', width: 244, phoneWidth: 335,
    },
    {
      id: 'statue', type: 'title', range: [at('ch2', 5.9), at('ch2', 8.9)],
      label: 'Thomas Cole, 1836', title: 'The headless<br>guardian',
      body: 'A colossal warrior still strides forward, shield raised. His head is already gone. He is defending nothing.', width: 244, phoneWidth: 308,
    },
    { id: 'water', type: 'center', range: [at('ch2', 9.9), at('ch3', 3.4)], text: 'And then, for a very long time, nothing.', phoneWidth: 162 },
    {
      id: 'ch3', type: 'title', range: [at('ch3', 5.6), at('ch3', 7.3)],
      label: 'Thomas Cole, 1836', title: 'Desolation',
      body: 'There are no people left in the picture. The marble is still here. The ivy is winning.', width: 244, phoneWidth: 320,
    },
    {
      id: 'column', type: 'title', range: [at('ch3', 7.6), at('ch3', 9.6)],
      label: 'Thomas Cole, 1836', title: 'The last column',
      body: 'One column stands where the city did. A bird has nested on top. It is the only thing here still being built.', width: 244, phoneWidth: 308,
    },
    {
      id: 'finale', type: 'title', range: [at('out', 3.9), at('return', 0.55)],
      label: 'Thomas Cole, 1833–1836', title: 'Every empire believes <br class="wide">it is the exception.',
      body: 'Thomas Cole painted this in 1836, for a country that was sixty years old.', width: 244, phoneWidth: 320,
      bodyRange: [at('out', 3.9), at('finale', 3.1)],   // paragraph gives way to the button
    },
  ];

  /* "Watch again" is offered in the ruined hall. Scrolling on does the same as the button. */
  const AGAIN_RANGE = [at('finale', 3.1), at('return', 0.55)];

  /* How long the button takes to play the return to the first hall, in milliseconds. */
  const AGAIN_MS = 5200;

  /* The scroll hint reads "watch again" from the way out of the last painting until the first hall is back. */
  const HINT_AGAIN_RANGE = [at('out', 3.9), at('return', 4.84)];

  /* The painting may not be touched: where the cursor says so (the two halls at rest). */
  const TOUCH_RANGES = [[0, at('in', 1.2)], [at('out', 4.2), at('return', 0.9)], [at('return', 4.84), end + 1]];

  // The first chapter now uses the photograph and two scroll-driven text beats.
  const visibleScenes = SCENES.filter((scene) => !['ch1', 'conqueror', 'sky', 'ch2', 'statue', 'water'].includes(scene.id));
  return { CHAPTERS, CARD_RANGES, RAIL_RANGE, SCENES: visibleScenes, AGAIN_RANGE, AGAIN_MS, HINT_AGAIN_RANGE, TOUCH_RANGES };
}
