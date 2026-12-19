(() => {
  const root = document.documentElement;
  const toggle = document.querySelector('.theme-toggle');
  const icon = document.querySelector('.theme-icon');
  const label = document.querySelector('.theme-label');
  const metaTheme = document.querySelector('meta[name="theme-color"]');

  let savedTheme = null;
  try { savedTheme = localStorage.getItem('aakashdeep-theme'); } catch (_) { /* Storage can be unavailable in private contexts. */ }
  const preferredTheme = window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark';
  root.dataset.theme = savedTheme || preferredTheme;

  function updateThemeControl() {
    const light = root.dataset.theme === 'light';
    toggle.setAttribute('aria-label', `Switch to ${light ? 'dark' : 'light'} mode`);
    toggle.title = `Switch to ${light ? 'dark' : 'light'} mode`;
    icon.textContent = light ? '☾' : '☼';
    label.textContent = light ? 'Dark mode' : 'Light mode';
    metaTheme.content = light ? '#f3f2ec' : '#101a1b';
  }
  updateThemeControl();
  toggle.addEventListener('click', () => {
    root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
    try { localStorage.setItem('aakashdeep-theme', root.dataset.theme); } catch (_) { /* Theme still works for this visit. */ }
    updateThemeControl();
  });

  const filters = [...document.querySelectorAll('.filter')];
  const projects = [...document.querySelectorAll('.project-card')];
  const empty = document.querySelector('.filter-empty');
  filters.forEach((button) => button.addEventListener('click', () => {
    const selected = button.dataset.filter;
    filters.forEach((item) => {
      const active = item === button;
      item.classList.toggle('active', active);
      item.setAttribute('aria-pressed', String(active));
    });
    let visible = 0;
    projects.forEach((project) => {
      const categories = project.dataset.category.split(' ');
      const show = selected === 'all' || categories.includes(selected);
      project.hidden = !show;
      if (show) visible++;
    });
    empty.hidden = visible > 0;
  }));

  const navLinks = [...document.querySelectorAll('.nav-link')];
  const sections = navLinks.map((link) => document.querySelector(link.getAttribute('href'))).filter(Boolean);
  const observer = new IntersectionObserver((entries) => {
    const visible = entries.filter((entry) => entry.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
    if (!visible) return;
    navLinks.forEach((link) => link.classList.toggle('active', link.getAttribute('href') === `#${visible.target.id}`));
  }, { rootMargin: '-25% 0px -60% 0px', threshold: [0, .15, .4] });
  sections.forEach((section) => observer.observe(section));
})();
