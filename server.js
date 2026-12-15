const express = require('express');
const path = require('path');

const app = express();
const PUBLIC_DIR = path.join(__dirname, 'public');

app.use(express.static(PUBLIC_DIR));

// GET /api/news
app.get('/api/news', (req, res) => {
  const items = [
    { id: 1, title: 'Node.js 22: что нового', category: 'Backend', summary: 'Улучшения производительности и новые API.' },
    { id: 2, title: 'WebAssembly набирает обороты', category: 'Frontend', summary: 'Обзор поддержки в браузерах и тулинга.' },
    { id: 3, title: 'Service Worker: гайд для начинающих', category: 'PWA', summary: 'Жизненный цикл и базовые стратегии кэширования.' },
    { id: 4, title: 'TypeScript 5.5: улучшения типизации', category: 'TS', summary: 'Новые возможности языка и компилятора.' },
    { id: 5, title: 'CSS Container Queries в деле', category: 'Frontend', summary: 'Как строить адаптивные компоненты без медиазапросов.' },
    { id: 6, title: 'HTTP/3 и QUIC: практический разбор', category: 'Network', summary: 'Что меняется для веб-разработчика.' },
    { id: 7, title: 'Deno 2.0: совместимость с npm', category: 'Backend', summary: 'Плюсы и минусы для миграции проектов.' },
    { id: 8, title: 'Оптимизация изображений в 2026', category: 'Performance', summary: 'AVIF, WebP и ленивая загрузка.' },
  ];
  res.json({ items, serverTime: new Date().toISOString() });
});

// GET /api/tips (с искусственной задержкой 700 мс)
app.get('/api/tips', (req, res) => {
  const tips = [
    { id: 1, text: 'Кэшируйте App Shell в install Service Worker.' },
    { id: 2, text: 'Всегда клонируйте Response перед cache.put().' },
    { id: 3, text: 'Ставьте sw.js в корень public/ — так его scope покроет весь сайт.' },
    { id: 4, text: 'Проверяйте response.ok перед кэшированием.' },
    { id: 5, text: 'Очищайте старые кэши в событии activate.' },
  ];
  setTimeout(() => {
    res.json({ items: tips, updatedAt: new Date().toISOString() });
  }, 700);
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server: http://localhost:${PORT}`));