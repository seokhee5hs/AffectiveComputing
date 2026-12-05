(() => {
  const episodes = window.WEBTOON_EPISODES;
  const { element, episodeUrl, episodeLabel, markRead } = window.Webtoon;

  const requested = new URLSearchParams(location.search).get('ep');
  const id = /^\d{1,2}$/.test(requested ?? '') ? requested.padStart(2, '0') : requested;
  const index = id === null ? 0 : episodes.findIndex(episode => episode.id === id);
  if (index < 0) {
    document.querySelector('#viewer-error').hidden = false;
    return;
  }

  const episode = episodes[index];
  const content = document.querySelector('#viewer-content');
  const select = document.querySelector('#episode-select');
  const modeToggle = document.querySelector('#mode-toggle');
  const progress = document.querySelector('#reading-progress');
  const panels = document.querySelector('#panels');
  const slideControls = document.querySelector('#presentation-controls');
  const previousPanel = document.querySelector('#previous-panel');
  const nextPanel = document.querySelector('#next-panel');
  const panelStatus = document.querySelector('#panel-status');
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');

  let presenting = false;
  let activePanel = 0;
  let read = false;
  let updateQueued = false;

  function renderPanel(panel, index) {
    const figure = element('figure', 'panel');
    const art = element('div', 'panel-art');
    const placeholder = element('p', 'panel-placeholder', `컷 ${index + 1} · 이미지 불러오는 중`);
    const image = element('img', 'panel-image');
    const dialogue = element('ul', 'dialogue');
    const caption = element('p', 'narration', panel.narration);
    const text = element('figcaption', 'panel-text');

    figure.id = `panel-${index + 1}`;
    image.alt = panel.alt;
    image.width = 1600;
    image.height = 1000;
    image.loading = index === 0 ? 'eager' : 'lazy';
    image.decoding = 'async';
    image.classList.add('image-pending');
    image.addEventListener('load', () => {
      image.classList.remove('image-pending');
      placeholder.hidden = true;
    });
    image.addEventListener('error', () => {
      image.classList.add('image-pending');
      placeholder.textContent = `컷 ${index + 1} · 이미지를 불러올 수 없습니다.`;
      placeholder.hidden = false;
    });
    if (episode.status === 'published' || panel.imageReady) {
      image.src = panel.image;
    }

    for (const bubble of panel.bubbles) {
      const item = element('li', 'speech');
      item.dataset.position = bubble.position;
      item.append(element('span', 'speaker', bubble.speaker), element('span', '', bubble.text));
      dialogue.append(item);
    }

    dialogue.hidden = !panel.bubbles.length;
    caption.hidden = !panel.narration;
    text.hidden = dialogue.hidden && caption.hidden;
    art.append(placeholder, image);
    text.append(dialogue, caption);
    figure.append(art, text);
    return figure;
  }

  const slides = episode.panels.map(renderPanel);
  panels.append(...slides);

  for (const [entryIndex, entry] of episodes.entries()) {
    const option = element('option', '', `${episodeLabel(entry, entryIndex)} · ${entry.title}`);
    option.value = entry.id;
    select.append(option);
  }
  select.value = episode.id;
  select.addEventListener('change', () => { location.href = episodeUrl(select.value); });

  function episodeNavLink(label, href) {
    const item = element(href ? 'a' : 'span', 'button', label);
    if (href) item.href = href;
    else item.setAttribute('aria-disabled', 'true');
    return item;
  }

  const previous = episodes[index - 1];
  const next = episodes[index + 1];
  document.querySelector('#episode-nav').append(
    episodeNavLink('← 이전화', previous && episodeUrl(previous.id)),
    episodeNavLink('목록으로', './index.html#episodes'),
    episodeNavLink('다음화 →', next && episodeUrl(next.id)),
  );

  document.querySelector('#episode-title').textContent = episode.title;
  document.querySelector('#episode-number').textContent = episodeLabel(episode, index);
  document.querySelector('#episode-summary').textContent = episode.summary;
  const sources = document.querySelector('#source-list');
  for (const source of episode.sources) sources.append(element('li', '', source));
  document.querySelector('#sample-status').hidden = episode.status !== 'sample';
  document.title = `${index + 1}화 ${episode.title} | ${document.title}`;
  document.querySelector('[data-viewer-controls]').hidden = false;
  content.hidden = false;
  progress.hidden = false;

  function finishEpisode() {
    if (read) return;
    markRead(episode.id);
    read = true;
  }

  function updateProgress() {
    updateQueued = false;
    if (presenting) return;
    const headerBottom = document.querySelector('.viewer-header').getBoundingClientRect().bottom;
    const first = slides[0].getBoundingClientRect();
    const last = slides.at(-1).getBoundingClientRect();
    const distance = Math.max(1, last.bottom - first.top - (innerHeight - headerBottom));
    const value = Math.max(0, Math.min(100, (headerBottom - first.top) / distance * 100));
    progress.value = last.bottom <= innerHeight + 1 ? 100 : value;
    if (last.bottom <= innerHeight + 1 && last.bottom > headerBottom) finishEpisode();
  }

  function scheduleProgress() {
    if (updateQueued) return;
    updateQueued = true;
    requestAnimationFrame(updateProgress);
  }

  function nearestPanel() {
    const center = innerHeight / 2;
    return slides.reduce((nearest, slide, index) => {
      const bounds = slide.getBoundingClientRect();
      const distance = Math.abs((bounds.top + bounds.bottom) / 2 - center);
      return distance < nearest.distance ? { index, distance } : nearest;
    }, { index: 0, distance: Infinity }).index;
  }

  function showPanel(index) {
    activePanel = Math.max(0, Math.min(index, slides.length - 1));
    slides.forEach((slide, slideIndex) => { slide.hidden = slideIndex !== activePanel; });
    const image = slides[activePanel].querySelector('img');
    image.loading = 'eager';
    const following = slides[activePanel + 1];
    if (following) following.querySelector('.panel-image').loading = 'eager';
    slides[activePanel].classList.remove('reveal-pending');
    previousPanel.disabled = activePanel === 0;
    nextPanel.disabled = activePanel === slides.length - 1;
    panelStatus.textContent = `${activePanel + 1} / ${slides.length}컷`;
    progress.value = (activePanel + 1) / slides.length * 100;
    if (activePanel === slides.length - 1) finishEpisode();
  }

  function setPresentation(on) {
    if (on === presenting) return;
    const start = on ? nearestPanel() : activePanel;
    presenting = on;
    document.body.classList.toggle('presenting', on);
    modeToggle.setAttribute('aria-pressed', String(on));
    modeToggle.textContent = on ? '시연 종료' : '프레젠테이션 모드';
    slideControls.hidden = !on;

    if (on) {
      showPanel(start);
      window.scrollTo(0, 0);
    } else {
      slides.forEach(slide => { slide.hidden = false; });
      slides[start].scrollIntoView({ block: 'start', behavior: 'instant' });
      modeToggle.focus({ preventScroll: true });
      scheduleProgress();
    }
  }

  modeToggle.addEventListener('click', () => setPresentation(!presenting));
  previousPanel.addEventListener('click', () => showPanel(activePanel - 1));
  nextPanel.addEventListener('click', () => showPanel(activePanel + 1));
  window.addEventListener('keydown', event => {
    if (!presenting || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
    if (event.key === 'Escape') {
      event.preventDefault();
      setPresentation(false);
      return;
    }
    if (event.target.closest('select, input, textarea, [contenteditable]')) return;

    const offsets = { ArrowLeft: -1, ArrowUp: -1, ArrowRight: 1, ArrowDown: 1 };
    if (!Object.hasOwn(offsets, event.key)) return;
    event.preventDefault();
    showPanel(activePanel + offsets[event.key]);
  });

  if ('IntersectionObserver' in window && !reducedMotion.matches) {
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.classList.remove('reveal-pending');
        observer.unobserve(entry.target);
      }
    }, { threshold: 0.08 });
    for (const slide of slides) {
      slide.classList.add('reveal-pending');
      observer.observe(slide);
    }
  }

  window.addEventListener('scroll', scheduleProgress, { passive: true });
  window.addEventListener('resize', scheduleProgress);
  window.addEventListener('pageshow', scheduleProgress);
  scheduleProgress();
})();
