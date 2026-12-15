const newsList = document.getElementById('newsList');
const tipsList = document.getElementById('tipsList');
const newsTime = document.getElementById('newsTime');
const tipsTime = document.getElementById('tipsTime');
const networkStatus = document.getElementById('networkStatus');
const swStatus = document.getElementById('swStatus');
const installBtn = document.getElementById('installBtn');
const refreshBtn = document.getElementById('refreshBtn');

function updateNetworkStatus() {
  if (navigator.onLine) {
    networkStatus.textContent = 'Онлайн';
    networkStatus.classList.remove('offline');
  } else {
    networkStatus.textContent = 'Офлайн';
    networkStatus.classList.add('offline');
  }
}
window.addEventListener('online', updateNetworkStatus);
window.addEventListener('offline', updateNetworkStatus);
updateNetworkStatus();

async function loadNews() {
  try {
    const res = await fetch('/api/news');
    const data = await res.json();
    newsTime.textContent = `Обновлено: ${data.serverTime || '—'}`;
    newsList.textContent = '';
    (data.items || []).forEach((item) => {
      const li = document.createElement('li');
      li.textContent = `${item.title} — ${item.summary}`;
      newsList.appendChild(li);
    });
  } catch (e) {
    newsTime.textContent = 'Ошибка загрузки';
  }
}

async function loadTips() {
  try {
    const res = await fetch('/api/tips');
    const data = await res.json();
    tipsTime.textContent = `Обновлено: ${data.updatedAt || '—'}`;
    tipsList.textContent = '';
    (data.items || []).forEach((item) => {
      const li = document.createElement('li');
      li.textContent = item.text;
      tipsList.appendChild(li);
    });
  } catch (e) {
    tipsTime.textContent = 'Ошибка загрузки';
  }
}

refreshBtn.addEventListener('click', () => {
  loadNews();
  loadTips();
});

// Регистрация Service Worker
if ('serviceWorker' in navigator) {
  window.addEventListener('load', async () => {
    try {
      const reg = await navigator.serviceWorker.register('/sw.js');
      swStatus.textContent = `SW зарегистрирован, scope: ${reg.scope}`;
    } catch (err) {
      swStatus.textContent = 'Ошибка регистрации SW';
      console.error(err);
    }
  });
}

// Установка PWA
let deferredPrompt = null;
window.addEventListener('beforeinstallprompt', (e) => {
  e.preventDefault();
  deferredPrompt = e;
  installBtn.hidden = false;
});
installBtn.addEventListener('click', async () => {
  if (!deferredPrompt) return;
  deferredPrompt.prompt();
  await deferredPrompt.userChoice;
  deferredPrompt = null;
  installBtn.hidden = true;
});
window.addEventListener('appinstalled', () => {
  installBtn.hidden = true;
});

loadNews();
loadTips();