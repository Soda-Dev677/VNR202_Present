import { GROUP_SLIDES, GROUP_SPEECHES, GROUP_REFERENCES } from './group15-data.js?v=2';
export { GROUP_SLIDES };

function element(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text) node.textContent = text;
  return node;
}

export function mountGroupPresentation(stage) {
  const section = element('section', 'group-slide');
  section.id = 'groupSlide';
  section.setAttribute('aria-labelledby', 'groupSlideTitle');
  section.setAttribute('aria-hidden', 'true');
  section.inert = true;
  const content = element('div', 'group-slide__inner');
  const eyebrow = element('p', 'group-slide__eyebrow');
  const title = element('h2', 'group-slide__title');
  title.id = 'groupSlideTitle';
  title.tabIndex = -1;
  const intro = element('p', 'group-slide__intro');
  const grid = element('div', 'group-slide__grid');
  const quote = element('blockquote', 'group-slide__quote');
  const source = element('p', 'group-slide__source');
  content.append(eyebrow, title, intro, grid, quote, source);
  section.append(content);
  stage.append(section);
  content.addEventListener('wheel', event => {
    const canScroll = event.deltaY < 0 ? content.scrollTop > 0 : content.scrollTop + content.clientHeight < content.scrollHeight - 1;
    if (canScroll && !event.ctrlKey) event.stopPropagation();
  }, { passive: true });
  for (const type of ['touchstart', 'touchend']) content.addEventListener(type, event => {
    if (content.scrollHeight > content.clientHeight) event.stopPropagation();
  }, { passive: true });

  const tools = element('div', 'group-notes-tools');
  const notesButton = element('button', '', 'Lời dẫn');
  const refsButton = element('button', '', 'Tài liệu');
  notesButton.type = refsButton.type = 'button';
  tools.append(notesButton, refsButton);
  // Presenter controls stay off the audience-facing slide.
  const dialog = element('dialog', 'group-script-dialog');
  dialog.id = 'groupScriptDialog';
  dialog.setAttribute('aria-labelledby', 'groupScriptTitle');
  const close = element('button', 'group-script-dialog__close', 'Đóng ×');
  close.type = 'button';
  const heading = element('h2', '', 'Lời dẫn');
  heading.id = 'groupScriptTitle';
  const body = element('div', 'group-script-dialog__body');
  dialog.append(close, heading, body);
  stage.append(dialog);
  close.addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', event => {
    if (event.target !== dialog) return;
    const rect = dialog.getBoundingClientRect();
    if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) dialog.close();
  });
  // Native modal captures Escape; wheel/touch inside it must not change slides.
  for (const type of ['wheel', 'touchstart', 'touchend', 'keydown']) dialog.addEventListener(type, event => event.stopPropagation());
  let currentStop;
  let renderedId;
  function showScript(titleText, paragraphs) {
    heading.textContent = titleText;
    body.replaceChildren(...paragraphs.map(text => element('p', '', text)));
    dialog.showModal();
  }
  notesButton.addEventListener('click', () => {
    const slide = GROUP_SLIDES.find(item => item.id === currentStop.contentId);
    showScript(`Lời dẫn · ${slide?.label || currentStop.label}`, slide?.notes || GROUP_SPEECHES[currentStop.label] || []);
  });
  refsButton.addEventListener('click', () => showScript('Tài liệu tham khảo của nhóm', GROUP_REFERENCES));
  return {
    captureDestination(video) {
      if (!video.videoWidth || video.readyState < 2) return;
      const snapshot = document.createElement('canvas');
      snapshot.width = 1600;
      snapshot.height = Math.round(1600 * video.videoHeight / video.videoWidth);
      snapshot.getContext('2d').drawImage(video, 0, 0, snapshot.width, snapshot.height);
      section.style.setProperty('--forest-end-frame', `url("${snapshot.toDataURL('image/jpeg', 0.88)}")`);
    },
    update(stop) {
      currentStop = stop;
      const slide = GROUP_SLIDES.find(item => item.id === stop.contentId);
      const active = Boolean(slide);
      section.classList.toggle('is-on', active);
      section.setAttribute('aria-hidden', String(!active));
      section.inert = !active;
      stage.classList.toggle('has-group-slide', active);
      notesButton.disabled = !(slide?.notes.length || GROUP_SPEECHES[stop.label]?.length);
      if (!active || renderedId === slide.id) return;
      renderedId = slide.id;
      content.scrollTop = 0;
      section.dataset.part = slide.part;
      eyebrow.textContent = `PHẦN ${slide.part} / ${slide.label}`;
      title.textContent = slide.title;
      intro.textContent = slide.intro;
      intro.hidden = !slide.intro;
      quote.textContent = slide.quote;
      quote.hidden = !slide.quote;
      source.textContent = slide.source;
      grid.dataset.count = slide.cards.length;
      grid.replaceChildren(...slide.cards.map((card, i) => {
        const article = element('article', 'group-slide__card');
        const number = element('span', 'group-slide__number', String(i + 1).padStart(2, '0'));
        const h3 = element('h3', '', card.title);
        const p = element('p', '', card.body);
        article.append(number, h3, p);
        return article;
      }));
    },
  };
}
