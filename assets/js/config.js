fetch('./site.config.json')
  .then(r => r.json())
  .then(cfg => {
    document.title = cfg.siteName;
    const nameEl = document.getElementById('site-name'); if (nameEl) nameEl.textContent = cfg.siteName;
    const taglineEl = document.getElementById('tagline'); if (taglineEl) taglineEl.textContent = cfg.tagline;
    const authorEl = document.getElementById('author'); if (authorEl) authorEl.textContent = cfg.author;
    const yearEl = document.getElementById('year'); if (yearEl) yearEl.textContent = new Date().getFullYear();
  });