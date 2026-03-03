/* ═══════════════════════════════════════════════
   XININX — MAIN JAVASCRIPT
═══════════════════════════════════════════════ */

// ── Theme ──────────────────────────────────────
const THEME_KEY = 'xininx-theme';

function getTheme() {
  return localStorage.getItem(THEME_KEY) || 'light';
}
let visit = 0;
function applyTheme(theme) {
  document.documentElement.setAttribute('data-theme', theme);
  const btn = document.getElementById('theme-toggle');
  if (btn) btn.textContent = theme === 'dark' ? '☀️' : '🌙';
  localStorage.setItem(THEME_KEY, theme);
  if(visit > 0){
    window.location.reload();
  }
  visit += 1;
}

function toggleTheme() {
  applyTheme(getTheme() === 'dark' ? 'light' : 'dark');
}

// ── Mobile nav ─────────────────────────────────
function toggleMobileNav() {
  const drawer = document.getElementById('mobile-drawer');
  const ham = document.getElementById('hamburger');
  const open = drawer.classList.toggle('open');
  ham.classList.toggle('open', open);
  document.body.style.overflow = open ? 'hidden' : '';
}

function closeMobileNav() {
  const drawer = document.getElementById('mobile-drawer');
  const ham = document.getElementById('hamburger');
  drawer.classList.remove('open');
  ham.classList.remove('open');
  document.body.style.overflow = '';
}

// ── Announce bar ───────────────────────────────
function closeAnnounce() {
  const bar = document.getElementById('announce-bar');
  if (bar) { bar.style.display = 'none'; }
}

// ── OS tab switching ───────────────────────────
function switchOS(os, el) {
  document.querySelectorAll('.os-tab').forEach(t => t.classList.remove('active'));
  document.querySelectorAll('.dl-panel').forEach(p => p.classList.remove('active'));
  el.classList.add('active');
  const panel = document.getElementById('dl-' + os);
  if (panel) panel.classList.add('active');
  // Update install command
  updateInstallCmd(os);
}

const installCmds = {
  windows: 'winget install Xininx.Xininx',
  mac:     'brew tap xininx/tap && brew install xininx',
  linux:   'curl -fsSL https://get.xininx.dev | sh',
  docker:  'docker pull xininx/xininx:latest',
  source:  'git clone https://github.com/xininx/xininx && cd xininx && ./bootstrap.sh',
};

function updateInstallCmd(os) {
  const el = document.getElementById('quick-install-cmd');
  if (el && installCmds[os]) el.textContent = installCmds[os];
}

// ── Copy to clipboard ──────────────────────────
function copyInstall() {
  const cmd = document.getElementById('quick-install-cmd');
  if (!cmd) return;
  navigator.clipboard.writeText(cmd.textContent.trim()).then(() => {
    const btn = document.getElementById('copy-install-btn');
    if (!btn) return;
    const orig = btn.textContent;
    btn.textContent = '✓ Copied!';
    btn.classList.add('copied');
    setTimeout(() => { btn.textContent = orig; btn.classList.remove('copied'); }, 2000);
  });
}

function copyText(text, btn) {
  navigator.clipboard.writeText(text).then(() => {
    if (!btn) return;
    const orig = btn.textContent;
    btn.textContent = '✓ Copied!';
    btn.classList.add('copied');
    setTimeout(() => { btn.textContent = orig; btn.classList.remove('copied'); }, 2000);
  });
}

// ── Download simulation ────────────────────────
function simulateDownload(filename) {
  const toast = document.getElementById('dl-toast');
  const fn = document.getElementById('toast-filename');
  const bar = document.getElementById('toast-bar');
  if (!toast) return;
  if (fn) fn.textContent = filename;
  if (bar) { bar.style.width = '0%'; }
  toast.style.display = 'flex';
  requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      if (bar) bar.style.width = '100%';
    });
  });
  setTimeout(() => { toast.style.display = 'none'; }, 3600);
}

function closeToast() {
  const t = document.getElementById('dl-toast');
  if (t) t.style.display = 'none';
}

// ── Code tabs ──────────────────────────────────
function switchCodeTab(tab, el) {
  document.querySelectorAll('.code-tab').forEach(t => t.classList.remove('active'));
  document.querySelectorAll('.code-example-panel').forEach(p => p.classList.remove('active'));
  el.classList.add('active');
  const panel = document.getElementById('code-panel-' + tab);
  if (panel) panel.classList.add('active');
}

// ── Forge tabs ─────────────────────────────────
function switchForgeTab(tab, el) {
  document.querySelectorAll('.fp-tab').forEach(t => t.classList.remove('active'));
  document.querySelectorAll('.forge-tab-content').forEach(p => p.classList.remove('active'));
  el.classList.add('active');
  const panel = document.getElementById('forge-tab-' + tab);
  if (panel) panel.classList.add('active');
}

// ── Search overlay ─────────────────────────────
function openSearch() {
  const o = document.getElementById('search-overlay');
  if (o) { o.classList.add('open'); document.getElementById('search-input')?.focus(); }
}
function closeSearch() {
  const o = document.getElementById('search-overlay');
  if (o) o.classList.remove('open');
}

// ── Scroll behaviors ───────────────────────────
let lastScrollY = 0;
function onScroll() {
  const y = window.scrollY;
  const nav = document.getElementById('navbar');
  const scrollTopBtn = document.getElementById('scroll-top');
  if (nav) nav.classList.toggle('scrolled', y > 10);
  if (scrollTopBtn) scrollTopBtn.style.display = y > 500 ? 'grid' : 'none';
  lastScrollY = y;
}

// ── Reveal on scroll ───────────────────────────
const revealObserver = new IntersectionObserver(
  (entries) => entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); revealObserver.unobserve(e.target); } }),
  { threshold: 0.1, rootMargin: '0px 0px -40px 0px' }
);

// ── Keyboard shortcuts ─────────────────────────
document.addEventListener('keydown', (e) => {
  if ((e.ctrlKey || e.metaKey) && e.key === 'k') { e.preventDefault(); openSearch(); }
  if (e.key === 'Escape') { closeSearch(); closeMobileNav(); }
});

// ── Animated counters ──────────────────────────
function animateCounter(el) {
  const target = parseFloat(el.dataset.target);
  const suffix = el.dataset.suffix || '';
  const prefix = el.dataset.prefix || '';
  const duration = 1600;
  const start = performance.now();
  const isDecimal = String(target).includes('.');

  function step(now) {
    const progress = Math.min((now - start) / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    const val = target * eased;
    el.textContent = prefix + (isDecimal ? val.toFixed(1) : Math.floor(val).toLocaleString()) + suffix;
    if (progress < 1) requestAnimationFrame(step);
  }
  requestAnimationFrame(step);
}

const counterObserver = new IntersectionObserver(
  (entries) => entries.forEach(e => {
    if (e.isIntersecting) {
      animateCounter(e.target);
      counterObserver.unobserve(e.target);
    }
  }),
  { threshold: 0.5 }
);

// ── Init ───────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  // Apply saved theme
  applyTheme(getTheme());

  // Scroll listener
  window.addEventListener('scroll', onScroll, { passive: true });

  // Reveal
  document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

  // Counters
  document.querySelectorAll('[data-target]').forEach(el => counterObserver.observe(el));

  // Search overlay close on bg click
  document.getElementById('search-overlay')?.addEventListener('click', function(e) {
    if (e.target === this) closeSearch();
  });

  // Mobile nav links close drawer
  document.querySelectorAll('.mobile-drawer a').forEach(a => {
    a.addEventListener('click', closeMobileNav);
  });

  // Typewriter in hero terminal
  initTypewriter();

  setTimeout(() => {
    document.getElementById("announce-bar").style.display ='none';
  },2000);



  // ── Search logic ───────────────────────────────
const searchInput = document.getElementById('search-input');
const searchItems = () =>
  Array.from(document.querySelectorAll('.search-result-item'));

if (searchInput) {
  searchInput.addEventListener('input', () => {
    const q = searchInput.value.trim().toLowerCase();

    searchItems().forEach(item => {
      const text = (
        item.dataset.search +
        ' ' +
        item.innerText
      ).toLowerCase();

      item.style.display = text.includes(q) ? 'flex' : 'none';
    });
  });
}

searchInput?.addEventListener('keydown', (e) => {
  if (e.key === 'Enter') {
    const first = document.querySelector('.search-result-item:not([style*="none"])');
    if (first) first.click();
  }
});



});

// ── Typewriter effect ──────────────────────────
function initTypewriter() {
  const el = document.getElementById('term-output');
  if (!el) return;
  const lines = [
    { text: '$ xninc run main.xnx', cls: 'tok-prompt', delay: 400 },
    { text: '▶ Compiling main.xnx...', cls: 'tok-comment', delay: 900 },
    { text: '✓ Compiled in 0.12s', cls: 'tok-fn', delay: 1300 },
    { text: 'Hello, World! 👋', cls: 'tok-out', delay: 1700 },
    { text: 'Users: Alice, Bob, Carol', cls: 'tok-out', delay: 2000 },
    { text: 'Done. Exit code: 0', cls: 'tok-comment', delay: 2400 },
  ];
  lines.forEach(({ text, cls, delay }) => {
    setTimeout(() => {
      const div = document.createElement('div');
      div.className = cls;
      div.textContent = text;
      div.style.animation = 'fadeSlideUp .3s ease both';
      el.appendChild(div);
      el.scrollTop = el.scrollHeight;
    }, delay);
  });
}
