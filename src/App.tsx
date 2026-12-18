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
            <h2 id="slide2Heading">Mở rộng khái niệm – Nhận diện “<span style={{ color: 'var(--accent)' }}>Tiêu cực</span>”</h2>
          </div>
        </section>
        <section className="concept-scene" id="conceptScene" aria-hidden="true" aria-label="Khái niệm và chủ thể thực hiện hành vi tham nhũng">
          <figure className="concept-scene__figure">
            <img src="assets/custom/khai-niem-tham-nhung.jpg" alt="Phiên họp thứ 24 của Ban Chỉ đạo Trung ương về phòng, chống tham nhũng, tiêu cực" />
            <figcaption>Hoạt động phòng, chống tham nhũng, tiêu cực</figcaption>
          </figure>
          <div className="concept-scene__copy">
            <div id="conceptDefinition">
              <h1>Tham nhũng là gì?</h1>
              <p>Tham nhũng là hành vi của người <strong>có chức vụ, quyền hạn</strong> đã <strong>lợi dụng chức vụ, quyền hạn đó</strong> <strong>vì vụ lợi.</strong></p>
            </div>
            <div id="conceptSubject" hidden>
              <h2>3 dấu hiệu nhận diện cốt lõi</h2>
              <ol className="concept-scene__signs">
                <li><strong>Chủ thể thực hiện:</strong> Phải là người có chức vụ, quyền hạn (cán bộ, công chức, viên chức hoặc người được giao thực hiện nhiệm vụ công vụ).</li>
                <li><strong>Phương thức thực hiện:</strong> Lợi dụng, lạm dụng quyền lực được giao làm trái quy định của pháp luật.</li>
                <li><strong>Động cơ, mục đích:</strong> Nhằm thu lợi ích vật chất hoặc lợi ích phi vật chất bất chính cho bản thân, gia đình hoặc nhóm lợi ích.</li>
              </ol>
            </div>
            <div id="negativeContent" hidden>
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
        <section className="behavior-scene" id="behaviorScene" aria-hidden="true" aria-label="Slide 3: Biểu hiện qua các hành vi tham nhũng phổ biến">
          <header className="behavior-scene__heading">
            <h2>Những hành vi tham nhũng phổ biến</h2>
          </header>
          <article className="behavior-panel" data-behavior="0">
            <figure>
              <img src="assets/custom/viet-a-soft.svg?v=1" alt="Phan Quốc Việt tại phiên tòa liên quan Công ty Việt Á, ngày 27/12/2023" />
              <figcaption>Vụ Việt Á · Ảnh: Phúc Bình / Báo Thanh Niên · 27/12/2023 · Đã làm mờ mặt theo yêu cầu của nhóm</figcaption>
            </figure>
            <div className="behavior-panel__copy">
              <p className="behavior-panel__number">Nhóm 01 / 03</p>
              <h3>Chiếm đoạt &amp; trục lợi trực tiếp</h3>
              <ul><li>Tham ô tài sản; lạm dụng chức vụ, quyền hạn để chiếm đoạt tài sản.</li><li>Đưa, nhận và môi giới hối lộ.</li></ul>
              <p className="behavior-panel__example"><strong>Ví dụ: Vụ Việt Á</strong><br />Minh họa hành vi đưa, nhận hối lộ để trục lợi.</p>
              <a href="https://thanhnien.vn/hinh-anh-dau-tien-tai-toa-an-ve-ong-chu-cong-ty-viet-a-phan-quoc-viet-18523122708353711.htm" target="_blank" rel="noreferrer">Nguồn ảnh: Báo Thanh Niên ↗</a>
            </div>
          </article>
          <article className="behavior-panel" data-behavior="1" hidden>
            <figure>
              <img src="assets/custom/sai-gon-dai-ninh.jpg" alt="Các bị cáo tại phiên tòa vụ Sài Gòn Đại Ninh, tháng 1/2025" />
              <figcaption>Vụ Sài Gòn Đại Ninh · Nguồn ảnh: Báo Công lý · 17/01/2025</figcaption>
            </figure>
            <div className="behavior-panel__copy">
              <p className="behavior-panel__number">Nhóm 02 / 03</p>
              <h3>Lạm quyền trong công vụ</h3>
              <ul><li>Lợi dụng chức vụ, quyền hạn làm trái quy định vì vụ lợi.</li><li>Lạm quyền hoặc gây ảnh hưởng đến người khác để trục lợi.</li></ul>
              <p className="behavior-panel__example"><strong>Ví dụ: Vụ Sài Gòn Đại Ninh</strong><br />Can thiệp, làm thay đổi kết luận thanh tra để trục lợi.</p>
              <a href="https://congly.vn/su-an-han-muon-mang-cua-cac-cuu-quan-chuc-trong-vu-sai-gon-dai-ninh-466676.html" target="_blank" rel="noreferrer">Nguồn ảnh: Báo Công lý ↗</a>
            </div>
          </article>
          <article className="behavior-panel" data-behavior="2" hidden>
            <figure>
              <img src="assets/custom/dang-kiem-masked.svg?v=2" alt="Ảnh minh họa vụ Cục Đăng kiểm do nhóm cung cấp; đã che mặt ba cảnh sát" />
              <figcaption>Vụ Cục Đăng kiểm · Ảnh do nhóm cung cấp · Đã che mặt cảnh sát</figcaption>
            </figure>
            <div className="behavior-panel__copy">
              <p className="behavior-panel__number">Nhóm 03 / 03</p>
              <h3>Nhũng nhiễu &amp; bao che</h3>
              <ul><li>Gây khó khăn, kéo dài thủ tục để vòi vĩnh người dân và doanh nghiệp.</li><li>Giả mạo trong công tác vì vụ lợi.</li><li>Bao che người vi phạm pháp luật vì vụ lợi.</li></ul>
              <p className="behavior-panel__example"><strong>Ví dụ: Vụ Cục Đăng kiểm</strong><br />Nhận tiền để bỏ qua sai phạm trong hoạt động đăng kiểm.</p>
            </div>
          </article>
        </section>
        <section className="part-two-scene" id="partTwoScene" aria-hidden="true" aria-label="Phần 2: Tác hại và nhiệm vụ phòng, chống tham nhũng, tiêu cực">
          <div className="part-two-scene__backdrop" aria-hidden="true" />
          <div className="part-two-scene__reveal">
            <div className="part-cover__copy">
              <p className="part-cover__label">Phần 02</p>
              <h2 className="part-cover__title">Tác hại và nhiệm vụ phòng, chống tham nhũng, tiêu cực</h2>
            </div>
            <div className="part-two-scene__light" aria-hidden="true" />
          </div>
          <div className="part-two-scene__sparks" aria-hidden="true"><i /><i /><i /><i /><i /><i /></div>
        </section>
        <section className="part-two-scene part-cover--3" id="partThreeScene" aria-hidden="true" aria-label="Phần 3: Những thắng lợi vĩ đại của cách mạng Việt Nam">
          <div className="part-two-scene__backdrop" aria-hidden="true" />
          <div className="part-two-scene__reveal">
            <div className="part-cover__copy">
              <p className="part-cover__label">Phần 03</p>
              <h2 className="part-cover__title">Những thắng lợi vĩ đại của cách mạng Việt Nam</h2>
            </div>
            <div className="part-two-scene__light" aria-hidden="true" />
          </div>
          <div className="part-two-scene__sparks" aria-hidden="true"><i /><i /><i /><i /><i /><i /></div>
        </section>
        <section className="part-two-scene part-cover--4" id="partFourScene" aria-hidden="true" aria-label="Phần 4: Những bài học lớn và liên hệ hiện nay">
          <div className="part-two-scene__backdrop" aria-hidden="true" />
          <div className="part-two-scene__reveal">
            <div className="part-cover__copy">
              <p className="part-cover__label">Phần 04</p>
              <h2 className="part-cover__title">Những bài học lớn và liên hệ hiện nay</h2>
            </div>
            <div className="part-two-scene__light" aria-hidden="true" />
          </div>
          <div className="part-two-scene__sparks" aria-hidden="true"><i /><i /><i /><i /><i /><i /></div>
        </section>
        <section className="forest-journey" id="forestJourney" aria-hidden="true" aria-label="Tiến vào rừng vàng">
          <video id="forestVideo" muted playsInline preload="auto" poster="assets/custom/forest-journey-start.png" aria-hidden="true">
            <source src="assets/custom/forest-journey-trimmed.mp4" type="video/mp4" />
          </video>
          <canvas className="forest-journey__canopy" tabIndex={-1} role="group" aria-label="Tranh treo: bấm vào tranh hoặc dùng phím 1 đến 5 để đưa camera lại gần" />
          <aside id="forestInspect" className="forest-inspect" aria-labelledby="forestCardTitle" hidden>
            <button className="forest-inspect__close" type="button" aria-label="Lùi camera về toàn cảnh">← Toàn cảnh</button>
            <div className="forest-inspect__description" aria-live="polite">
              <h3 id="forestCardTitle" />
              <p id="forestCardSummary" />
            </div>
            <a id="forestCardSource" target="_blank" rel="noreferrer">Nguồn ảnh ↗</a>
          </aside>
          <div className="lesson-gallery__copy">
            <p>PHẦN 3 / BÀI HỌC KINH NGHIỆM</p>
            <h2>Năm bài học lớn của cách mạng Việt Nam</h2>
            <span>Chọn một bức tranh để khám phá · Phím 1–5</span>
          </div>
          <button id="forestPlay" className="forest-journey__play" type="button" hidden>Phát chuyển cảnh</button>
        </section>
        <section className="vertical-root-gallery" id="verticalRootGallery" aria-hidden="true" aria-labelledby="verticalRootTitle" inert>
          <canvas aria-hidden="true" />
          <div className="vertical-root-gallery__copy">
            <p className="vertical-root-gallery__label">Tiếp nối chuyên đề</p>
            <h2 id="verticalRootTitle">Nội dung<br />tiếp theo</h2>
            <p className="vertical-root-gallery__hint">Chọn một tờ giấy để đi đến phần tiếp theo.</p>
            <p className="vertical-root-gallery__shortcut">Phím 2, 3, 4 để chọn phần</p>
            <p className="vertical-root-gallery__status" role="status">Đang chuẩn bị cây rễ…</p>
          </div>
          <nav className="vertical-root-gallery__links" aria-label="Chọn phần trình bày">
              <button type="button" data-part="part2"><span>02</span> Tác hại và nhiệm vụ phòng, chống tham nhũng, tiêu cực <span aria-hidden="true">↗</span></button>
              <button type="button" data-part="part3"><span>03</span> Những thắng lợi vĩ đại của cách mạng Việt Nam <span aria-hidden="true">↗</span></button>
              <button type="button" data-part="part4"><span>04</span> Những bài học lớn và liên hệ hiện nay <span aria-hidden="true">↗</span></button>
          </nav>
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
        <nav className="scroll-timeline" aria-label="Điều hướng trang">
          <button className="page-arrow" id="pagePrev" type="button" aria-label="Trang trước" title="Trang trước">↑</button>
          <div className="scroll-timeline__status"><span id="timelineScript">Kịch bản: Giới thiệu chuyên đề</span><span id="timelinePercent">0%</span></div>
          <div className="scroll-timeline__track" id="timelineTrack"></div>
          <button className="page-arrow" id="pageNext" type="button" aria-label="Trang sau" title="Trang sau">↓</button>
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
