// ===== Настройки шапки =====
const CLUB_NAME = 'Клуб настольного тенниса "Секта"';

// Список страниц для меню: [файл, подпись]
// Чтобы добавить страницу — добавь одну строку в этот массив.
const PAGES = [
  ['index.html', 'Главная'],
  ['rules.html', 'Правила'],
  ['schedule.html', 'Расписание'],
];

// ===== Отрисовка шапки =====
(function () {
  const header = document.getElementById('shapka');
  if (!header) return;

  // Текущая страница — из адресной строки (без пути и параметров)
  let current = window.location.pathname.split('/').pop();
  if (!current) current = 'index.html';
  current = current.toLowerCase();

  // Логотип
  const logo = document.createElement('img');
  logo.src = 'img/racket.svg';
  logo.alt = '';
  logo.className = 'logo';

  // Название клуба
  const title = document.createElement('h1');
  title.textContent = CLUB_NAME;

  // Меню
  const nav = document.createElement('nav');
  nav.className = 'menu';

  PAGES.forEach(function (page) {
    const file = page[0];
    const label = page[1];

    const link = document.createElement('a');
    link.className = 'btn';
    link.href = file;
    link.textContent = label;

    if (file.toLowerCase() === current) {
      link.classList.add('active');
    }

    nav.appendChild(link);
  });

  header.appendChild(logo);
  header.appendChild(title);
  header.appendChild(nav);
})();