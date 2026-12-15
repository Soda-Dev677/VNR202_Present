// The page markup of the original hero3d.html, unchanged except the note for a browser without WebGL 2. The engine
// (public/js/hero3d.js) finds these elements by id and class, fills the scene texts in and drives them; React renders
// them once and never again.
export default function App() {
  return (
    <>
      {/* Preloader */}
      <div className="preloader" id="preloader" role="status" aria-live="polite">
        <p className="preloader__top caps">Chuyên đề</p>
        <div className="preloader__frame" id="preFrame">
          <p className="preloader__title display">Phòng, chống tham nhũng, tiêu cực – nhiệm vụ cấp bách trong xây dựng, chỉnh đốn Đảng; nhìn lại những thắng lợi vĩ đại và bài học lớn của cách mạng Việt Nam dưới sự lãnh đạo của Đảng.</p>
        </div>
        <div className="preloader__enter" id="preEnter" hidden>
          <button className="btn-frame display" id="enterBtn" type="button">Bắt đầu</button>
          <button className="sound caps" type="button" data-sound-toggle aria-pressed="true">
            <span className="sound__bars" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i><i></i></span>
            <span data-sound-label>Sound [on]</span>
          </button>
        </div>
        <p className="preloader__count caps" id="preCount">000</p>
        <p className="preloader__status caps" id="preStatus">Rising</p>
        <p className="preloader__hint caps" id="preHint" hidden>Nên xem trên màn hình lớn. Cuộn chậm để khám phá.</p>
      </div>

      {/* Fixed stage */}
      <main className="stage" id="stage">
        {/* The whole picture is one WebGL canvas: the hall in 3D, then the film it flies into */}
        <canvas className="stage__canvas" id="gl" aria-hidden="true"></canvas>
        <section className="chapter-title" id="slide2Title" aria-hidden="true" aria-labelledby="slide2Heading">
          <p className="chapter-title__top">Chuyên đề</p>
          <div className="chapter-title__frame">
            <p className="chapter-title__number">Slide 2</p>
            <h2 id="slide2Heading">Mở rộng khái niệm – Nhận diện “Tiêu cực”</h2>
          </div>
        </section>
        <section className="concept-scene" id="conceptScene" aria-hidden="true" aria-label="Khái niệm và chủ thể thực hiện hành vi tham nhũng">
          <figure className="concept-scene__figure">
            <img src="assets/custom/khai-niem-tham-nhung.jpg" alt="Phiên họp thứ 24 của Ban Chỉ đạo Trung ương về phòng, chống tham nhũng, tiêu cực" />
            <figcaption>Hoạt động phòng, chống tham nhũng, tiêu cực</figcaption>
          </figure>
          <div className="concept-scene__copy">
            <div id="conceptDefinition">
              <p className="concept-scene__label">Slide 1 · Khái niệm</p>
              <h1>Tham nhũng là gì?</h1>
              <p>Tham nhũng là hành vi của người <strong>có chức vụ, quyền hạn</strong> đã <strong>lợi dụng chức vụ, quyền hạn đó</strong> <strong>vì vụ lợi.</strong></p>
            </div>
            <div id="conceptSubject" hidden>
              <p className="concept-scene__label">Slide 1 · Đặc điểm của tham nhũng</p>
              <h2>3 dấu hiệu nhận diện cốt lõi</h2>
              <ol className="concept-scene__signs">
                <li><strong>Chủ thể thực hiện:</strong> Phải là người có chức vụ, quyền hạn (cán bộ, công chức, viên chức hoặc người được giao thực hiện nhiệm vụ công vụ).</li>
                <li><strong>Phương thức thực hiện:</strong> Lợi dụng, lạm dụng quyền lực được giao làm trái quy định của pháp luật.</li>
                <li><strong>Động cơ, mục đích:</strong> Nhằm thu lợi ích vật chất hoặc lợi ích phi vật chất bất chính cho bản thân, gia đình hoặc nhóm lợi ích.</li>
              </ol>
            </div>
            <div id="negativeContent" hidden>
              <p className="concept-scene__label">Slide 2 · Mở rộng khái niệm</p>
              <h2>Nhận diện “Tiêu cực”</h2>
              <ul className="concept-scene__signs">
                <li><strong>Vì sao bổ sung “Tiêu cực” (từ Đại hội XIII – 2021)?</strong> Bao quát cả các hành vi suy thoái chưa đến mức xử lý hình sự nhưng làm hỏng bộ máy.</li>
                <li><strong>Bản chất của tiêu cực:</strong> Suy thoái tư tưởng chính trị, đạo đức, lối sống (chủ nghĩa cá nhân, cơ hội, thực dụng, bè phái, chạy chức, chạy quyền).</li>
                <li><strong>Mối quan hệ:</strong> Tiêu cực là “mảnh đất màu mỡ” → Tham nhũng là đỉnh điểm → Gắn liền với chống lãng phí.</li>
              </ul>
            </div>
            <p className="concept-scene__next" id="conceptNext">Cuộn tiếp để xem 3 dấu hiệu nhận diện ↓</p>
          </div>
        </section>
        <div className="custody-scene" id="custodyScene" aria-hidden="true">
          <div className="custody-scene__gate custody-scene__gate--left"><i /><i /><i /><i /><i /></div>
          <div className="custody-scene__gate custody-scene__gate--right"><i /><i /><i /><i /><i /></div>
          <div className="custody-scene__lock" aria-hidden="true">▣</div>
          <p className="custody-scene__caption">Kiểm soát quyền lực · Ngăn chặn tham nhũng</p>
        </div>
        <div className="fade fade--top" aria-hidden="true"></div>
        <div className="fade fade--bottom" aria-hidden="true"></div>

        <header className="header">
          <span className="header__about caps" aria-disabled="true">About</span>
          <a className="header__logo display" href="#top" id="logo" aria-label="Về đầu chuyên đề">Chuyên đề</a>
          <button className="sound caps" type="button" data-sound-toggle aria-pressed="true">
            <span className="sound__bars" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i><i></i></span>
            <span data-sound-label>Sound [on]</span>
          </button>
        </header>

        {/* Painting card (top right) */}
        <button className="card" id="card" type="button" aria-label="View the original painting">
          <span className="card__img"><img id="cardImg" alt="" src="assets/paintings/consummation-thumb.webp" /></span>
          <span className="card__cap" id="cardCap">III/V, The Consummation, 1836</span>
        </button>

        {/* Scene texts are rendered here by js/hero3d.js from js/content3d.js */}
        <div className="titles" id="titles"></div>
        <div className="bodies" id="bodies"></div>
        <div className="centers" id="centers"></div>

        <button className="btn-frame btn-frame--center display" id="againBtn" type="button">Watch again</button>

        {/* Chapter rail (bottom left) */}
        <nav className="rail" id="rail" aria-label="Chapters">
          <button className="rail__item" type="button" data-chapter="0">
            <span className="rail__line"><i></i></span>
            <span className="rail__row">
              <img className="rail__thumb" alt="" src="assets/custom/khai-niem-tham-nhung.jpg" />
              <span className="rail__view">Xem chi tiết</span>
              <span className="rail__text"><span className="rail__meta">Slide 1</span><span className="rail__name">Khái niệm<br />&amp; Chủ thể</span></span>
            </span>
          </button>
          <button className="rail__item" type="button" data-chapter="1">
            <span className="rail__line"><i></i></span>
            <span className="rail__row">
              <img className="rail__thumb" alt="" src="assets/paintings/destruction-thumb.webp" />
              <span className="rail__view">Click to view</span>
              <span className="rail__text"><span className="rail__meta">IV/V — Storm</span><span className="rail__name">1836<br />Destruction</span></span>
            </span>
          </button>
          <button className="rail__item" type="button" data-chapter="2">
            <span className="rail__line"><i></i></span>
            <span className="rail__row">
              <img className="rail__thumb" alt="" src="assets/paintings/desolation-thumb.webp" />
              <span className="rail__view">Click to view</span>
              <span className="rail__text"><span className="rail__meta">V/V — Moonrise</span><span className="rail__name">1836<br />Desolation</span></span>
            </span>
          </button>
        </nav>

        <p className="hint caps" id="hint">Scroll to<br /><span id="hintWord">step inside</span></p>
        <nav className="scroll-timeline" aria-label="Timeline nội dung">
          <div className="scroll-timeline__status"><span id="timelineScript">Kịch bản: Giới thiệu chuyên đề</span><span id="timelinePercent">0%</span></div>
          <div className="scroll-timeline__track" id="timelineTrack"></div>
        </nav>
      </main>

      {/* Original painting overlay */}
      <div className="overlay" id="overlay" role="dialog" aria-modal="true" aria-labelledby="ovTitle" hidden>
        <button className="overlay__close caps" type="button" id="ovClose">Close <span>(Esc)</span></button>
        <div className="overlay__left">
          <p className="overlay__year" id="ovYear"></p>
          <h2 className="overlay__title display" id="ovTitle"></h2>
          <p className="overlay__label" id="ovLabel"></p>
        </div>
        <figure className="overlay__figure"><img id="ovImg" alt="" /></figure>
        <div className="overlay__right" id="ovText"></div>
        <p className="overlay__note" id="ovNote"></p>
        <button className="sound sound--overlay caps" type="button" data-sound-toggle aria-pressed="true">
          <span className="sound__bars" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i><i></i></span>
          <span data-sound-label>Sound [on]</span>
        </button>
      </div>

      {/* Cursor (shown for a mouse only). Over the painting in the hall it turns into the museum's notice. */}
      <div className="cursor" id="cursor" aria-hidden="true">
        <svg viewBox="0 0 16 16" fill="none">
          <circle className="cursor__ring" cx="8" cy="8" r="7.75" stroke="#FBF8EE" strokeOpacity="0.25" strokeWidth="0.5" />
          <circle className="cursor__dot" cx="8" cy="8" r="2" fill="#FBF8EE" />
        </svg>
        <span className="cursor__touch"><img src="assets/ui/cursor-cross.svg" width={8.70711} height={8.70711} alt="" /><span>Please do not touch!</span></span>
      </div>

      {/* Scroll length */}
      <div className="scroll" id="top" aria-hidden="true"></div>

      <div className="no-gl caps" id="noGl"><p>This page needs WebGL 2.<br />Open it in a current browser.</p></div>
    </>
  );
}
