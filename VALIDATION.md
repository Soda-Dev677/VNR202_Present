# The Course of Empire

Run `npm install`, then `npm run dev`. Open http://localhost:5173/?q=0.
Production build: `npm run build`; serve `dist/` over HTTP(S).

## Verified on 15 December 2026

- All 10 supplied source/configuration files match the pasted code verbatim.
- All 56 CDN assets downloaded unchanged; every file matches its supplied byte count.
- `npm run build` and `npm run lint` pass. The two public stylesheet build notices are expected.
- Browser preloader reaches 100, reveals Enter, and opens the rendered museum hall.
- Scrolling advances through chapter controls, storm/night text, and the finale with Watch again.
- The chapter rail opens the original painting dialog with metadata and paragraphs. Escape returns focus to the rail.
- The sound toggle updates both header and dialog pressed states. Audible output and cross-fades were not independently measured.
- Phone 390 × 844 and tablet 768 × 1024 viewport checks have no horizontal overflow. Both preload successfully.
- Browser console reports no JavaScript errors during these checks. A GPU shader precision warning was observed.

## Remaining manual acceptance checks

- Inspect `window.__hero3d` directly in browser DevTools for quality level 0/fixed, total duration, segment IDs, and the two specified pose calls. The browser inspection tool exposes a DOM-only evaluation scope.
- Check network requests in DevTools for same-origin loading and phone `-720.bin` selection. Real touch-device behavior was not emulated by viewport resizing.
- Test a separate browser process without WebGL 2, landscape phone layout, and continuous visual registration through the full camera dive and circular rebuild.

The checks above refer to the initial supplied version.

## Custom introduction update

- Replaced the opening hall painting with the user's `Tiêu đề.jpg`, copied without modifying its bytes to `public/assets/custom/tieu-de.jpg`.
- Replaced the opening title and page/share metadata with the exact Vietnamese title supplied by the user.
- Added `public/css/custom-intro.css` for long Vietnamese text and system fonts supporting Vietnamese accents.
- Build and lint pass after this update. The new image and full title were visually checked in the browser.
- Later film chapters, their painting metadata, ambient audio and the finale remain the Thomas Cole demonstration. Only the introduction has been customized; the original film registration will not match this new image at the transition into chapter I.
