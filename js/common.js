(() => {
  const storageKey = 'hs-affective-webtoon:read:v1';

  function readEpisodes() {
    try {
      const saved = JSON.parse(localStorage.getItem(storageKey) || '[]');
      return Array.isArray(saved) ? saved : [];
    } catch {
      return [];
    }
  }

  function markRead(id) {
    try {
      localStorage.setItem(storageKey, JSON.stringify([...new Set([...readEpisodes(), id])]));
    } catch {
      // Storage can be disabled in the browser.
    }
  }

  function element(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text) node.textContent = text;
    return node;
  }

  function episodeUrl(id) {
    return `./viewer.html?ep=${encodeURIComponent(id)}`;
  }

  function episodeLabel(episode, index) {
    return `${index + 1}화 · ${episode.week}주차`;
  }

  window.Webtoon = { readEpisodes, markRead, element, episodeUrl, episodeLabel };
})();
