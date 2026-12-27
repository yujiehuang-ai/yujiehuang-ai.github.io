import { ui } from '../lib/i18n';
const lang = document.documentElement.lang.startsWith('zh') ? 'zh' : 'en';
const t = ui[lang];

const themeToggle = document.querySelector<HTMLButtonElement>('[data-theme-toggle]');
if (themeToggle) {
  themeToggle.hidden = false;
  themeToggle.addEventListener('click', () => {
    const next = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
    document.documentElement.dataset.theme = next;
    try { localStorage.setItem('theme', next); } catch { /* optional preference */ }
  });
}

const writing = document.querySelector<HTMLElement>('[data-writing]');
if (writing) {
  const controls = writing.querySelector<HTMLElement>('[data-writing-controls]');
  const input = writing.querySelector<HTMLInputElement>('[data-search-input]');
  const buttons = Array.from(writing.querySelectorAll<HTMLButtonElement>('[data-filter]'));
  const posts = Array.from(writing.querySelectorAll<HTMLElement>('[data-post]'));
  const count = writing.querySelector<HTMLElement>('[data-results]');
  const empty = writing.querySelector<HTMLElement>('[data-no-results]');
  let selectedTag = '';
  const normalize = (value: string) => value.normalize('NFKC').toLocaleLowerCase().trim();
  function filter(updateURL = true) {
    const query = normalize(input?.value || '');
    let total = 0;
    for (const post of posts) {
      const tags: string[] = JSON.parse(post.dataset.tags || '[]');
      const matches = (!selectedTag || tags.includes(selectedTag)) && (!query || normalize(post.dataset.search || '').includes(query));
      post.hidden = !matches;
      if (matches) total++;
    }
    buttons.forEach(button => button.setAttribute('aria-pressed', String(button.dataset.filter === selectedTag)));
    if (count) count.textContent = `${total} / ${posts.length} ${t.notes}`;
    if (empty) empty.hidden = total > 0;
    if (updateURL) {
      const url = new URL(window.location.href);
      if (input?.value.trim()) url.searchParams.set('q', input.value.trim()); else url.searchParams.delete('q');
      if (selectedTag) url.searchParams.set('tag', selectedTag); else url.searchParams.delete('tag');
      history.replaceState(null, '', url);
    }
  }
  function readURL() {
    const params = new URLSearchParams(window.location.search);
    if (input) input.value = params.get('q') || '';
    selectedTag = params.get('tag') || '';
    filter(false);
  }
  if (controls) controls.hidden = false;
  input?.addEventListener('input', () => filter());
  buttons.forEach(button => button.addEventListener('click', () => { selectedTag = button.dataset.filter || ''; filter(); }));
  writing.querySelector('[data-clear-search]')?.addEventListener('click', () => { if (input) input.value = ''; selectedTag = ''; filter(); input?.focus(); });
  window.addEventListener('popstate', readURL);
  readURL();
}

document.querySelectorAll<HTMLButtonElement>('[data-copy]').forEach(button => {
  button.hidden = false;
  button.addEventListener('click', async () => {
    const code = document.getElementById(button.dataset.copy || '');
    const status = button.parentElement?.querySelector<HTMLElement>('[role=status]');
    if (!code) return;
    try {
      await navigator.clipboard.writeText(code.textContent || '');
      if (status) status.textContent = lang === 'en' ? 'BibTeX copied.' : '已复制 BibTeX。';
    } catch {
      const selection = window.getSelection();
      const range = document.createRange();
      range.selectNodeContents(code);
      selection?.removeAllRanges();
      selection?.addRange(range);
      if (status) status.textContent = lang === 'en' ? 'Citation selected. Press Ctrl+C or Command+C to copy.' : '引用已选中，请按 Ctrl+C 或 Command+C 复制。';
    }
  });
});

const article = document.querySelector<HTMLElement>('[data-article]');
const progress = document.querySelector<HTMLElement>('[data-reading-progress]');
if (article && progress) {
  const update = () => {
    const total = article.offsetHeight - window.innerHeight;
    const percent = total > 0 ? Math.min(1, Math.max(0, (window.scrollY - article.offsetTop) / total)) : 1;
    progress.style.transform = `scaleX(${percent})`;
  };
  let scheduled = false;
  window.addEventListener('scroll', () => {
    if (!scheduled) {
      scheduled = true;
      requestAnimationFrame(() => { update(); scheduled = false; });
    }
  }, { passive: true });
  window.addEventListener('resize', update);
  update();
}
