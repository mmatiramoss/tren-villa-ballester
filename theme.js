const themeToggle = document.getElementById('theme-toggle');
const clockEl = document.getElementById('site-clock');

function updateClock() {
  if (!clockEl) return;
  const now = new Date();
  const timeString = now.toLocaleTimeString('es-AR', {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: false,
  });
  clockEl.textContent = timeString;
}

function setTheme(theme) {
  document.documentElement.dataset.theme = theme;
  localStorage.setItem('site-theme', theme);
  if (themeToggle) {
    themeToggle.textContent = theme === 'dark' ? '☾' : '☀';
    themeToggle.setAttribute('aria-label', theme === 'dark' ? 'Cambiar a modo claro' : 'Cambiar a modo oscuro');
  }
}

function toggleTheme() {
  const current = document.documentElement.dataset.theme || 'light';
  setTheme(current === 'dark' ? 'light' : 'dark');
}

const savedTheme = localStorage.getItem('site-theme');
const preferredTheme = savedTheme || (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
setTheme(preferredTheme);

if (themeToggle) {
  themeToggle.addEventListener('click', toggleTheme);
}

updateClock();
setInterval(updateClock, 1000);
