(() => {
  const episodes = window.WEBTOON_EPISODES;
  const { element, episodeUrl, episodeLabel, readEpisodes } = window.Webtoon;
  const grid = document.querySelector('#episode-grid');
  const statuses = new Map();

  function updateReadLabels() {
    const read = new Set(readEpisodes());
    for (const [id, status] of statuses) {
      status.hidden = !read.has(id);
    }
  }

  for (const [index, episode] of episodes.entries()) {
    const card = element('li', 'episode-card');
    const link = element('a', 'episode-card-link');
    const art = element('div', 'card-art');
    const image = element('img');
    const copy = element('div', 'card-copy');
    const label = element('p', 'card-number', episodeLabel(episode, index));
    const status = element('span', 'read-status', '읽음');
    const title = element('h3', '', episode.title);
    const keywords = element('p', 'card-keywords', episode.keywords.join(' · '));
    const arrow = element('span', 'card-arrow', '↗');

    link.href = episodeUrl(episode.id);
    image.alt = '';
    image.loading = 'lazy';
    image.decoding = 'async';
    arrow.setAttribute('aria-hidden', 'true');
    status.hidden = true;
    statuses.set(episode.id, status);

    const hasThumbnail = episode.status === 'published' || episode.panels[0].imageReady;
    const useFallback = () => {
      art.classList.add('sample-art');
      image.addEventListener('error', () => { image.hidden = true; }, { once: true });
      image.src = episode.thumbnailFallback;
    };
    if (hasThumbnail) {
      image.addEventListener('error', useFallback, { once: true });
      image.src = episode.thumbnail;
    } else {
      useFallback();
    }
    art.dataset.episode = episode.id;

    label.append(status);
    art.append(image);
    copy.append(label, title, keywords, arrow);
    link.append(art, copy);
    card.append(link);
    grid.append(card);
  }

  document.querySelector('#total-episodes').textContent = `총 ${episodes.length}화`;
  window.addEventListener('pageshow', updateReadLabels);
  window.addEventListener('storage', updateReadLabels);
  updateReadLabels();
})();
