(function () {
  const root = document.documentElement;
  const themeButton = document.querySelector('.theme-toggle');
  const savedTheme = localStorage.getItem('klh-math-theme');
  if (savedTheme === 'dark' || savedTheme === 'light') root.dataset.theme = savedTheme;

  if (themeButton) {
    themeButton.addEventListener('click', function () {
      const next = root.dataset.theme === 'dark' ? 'light' : 'dark';
      root.dataset.theme = next;
      localStorage.setItem('klh-math-theme', next);
      themeButton.setAttribute('aria-label', next === 'dark' ? 'Switch to light colour theme' : 'Switch to dark colour theme');
    });
  }

  const printButton = document.querySelector('.print-button');
  if (printButton) printButton.addEventListener('click', function () { window.print(); });

  const article = document.querySelector('.paper-article');
  const toc = document.querySelector('.toc-list');
  if (article && toc) {
    const headings = Array.from(article.querySelectorAll('.article-section > h2'));
    headings.forEach(function (heading, index) {
      const section = heading.closest('.article-section');
      if (!section.id) section.id = 'section-' + (index + 1);
      const link = document.createElement('a');
      link.href = '#' + section.id;
      link.textContent = heading.textContent;
      link.dataset.section = section.id;
      toc.appendChild(link);
    });

    if ('IntersectionObserver' in window) {
      const links = Array.from(toc.querySelectorAll('a'));
      const observer = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          links.forEach(function (link) {
            link.classList.toggle('active', link.dataset.section === entry.target.id);
          });
        });
      }, { rootMargin: '-18% 0px -68% 0px' });
      headings.forEach(function (heading) { observer.observe(heading.closest('.article-section')); });
    }

    const wordCount = article.innerText.trim().split(/\s+/).length;
    const readingTime = document.getElementById('reading-time');
    if (readingTime) readingTime.textContent = 'About ' + Math.max(1, Math.ceil(wordCount / 220)) + ' minutes';

    const progress = document.querySelector('.reading-progress span');
    if (progress) {
      const updateProgress = function () {
        const total = document.documentElement.scrollHeight - window.innerHeight;
        const amount = total > 0 ? Math.min(100, Math.max(0, window.scrollY / total * 100)) : 0;
        progress.style.width = amount + '%';
      };
      window.addEventListener('scroll', updateProgress, { passive: true });
      window.addEventListener('resize', updateProgress);
      updateProgress();
    }
  }

  const citationButton = document.querySelector('.copy-citation');
  if (citationButton) {
    citationButton.addEventListener('click', async function () {
      const citation = citationButton.dataset.citation;
      try {
        await navigator.clipboard.writeText(citation);
        citationButton.textContent = 'Citation copied';
      } catch (error) {
        citationButton.textContent = citation;
      }
      window.setTimeout(function () { citationButton.textContent = 'Copy citation'; }, 2200);
    });
  }
}());
