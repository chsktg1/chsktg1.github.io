// All content is already in the document. Reveal only controls with handlers.
(() => {
  const root = document.documentElement;
  const theme = document.querySelector('.theme');
  const preferred = matchMedia('(prefers-color-scheme: dark)');
  function setTheme(dark) {
    root.dataset.theme = dark ? 'dark' : 'light';
    theme.setAttribute('aria-label', dark ? 'Switch to light mode' : 'Switch to dark mode');
    theme.title = theme.getAttribute('aria-label');
  }
  setTheme(preferred.matches);
  theme.onclick = () => setTheme(root.dataset.theme !== 'dark');
  theme.hidden = false;
  preferred.addEventListener?.('change', event => setTheme(event.matches));

  const filters = document.querySelector('#filters');
  const groups = [...document.querySelectorAll('#builds .group')];
  const cards = document.querySelectorAll('#builds .card');
  filters.addEventListener('click', event => {
    const target = event.target.closest('button[data-filter]');
    if (!target) return;
    const id = target.dataset.filter;
    for (const button of filters.children) {
      button.setAttribute('aria-pressed', String(button === target));
    }
    for (const group of groups) group.hidden = id !== 'all' && id !== group.id;
    const visible = document.querySelectorAll('#builds .group:not([hidden]) .card');
    document.querySelector('#result').textContent = visible.length + ' of ' + cards.length + ' builds';
  });
  filters.hidden = false;

  const expand = document.querySelector('#expand');
  const rows = [...document.querySelectorAll('#earlier details')];
  function sync() {
    const allOpen = rows.every(row => row.open);
    expand.setAttribute('aria-expanded', String(allOpen));
    expand.firstChild.textContent = allOpen ? 'Collapse all ' : 'Expand all ';
  }
  expand.onclick = () => {
    const next = !rows.every(row => row.open);
    for (const row of rows) row.open = next;
    sync();
  };
  for (const row of rows) row.addEventListener('toggle', sync);
  sync();
  expand.hidden = false;
})();
