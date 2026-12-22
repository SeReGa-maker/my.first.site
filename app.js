// script.js

// Находим все элементы
const pagesInput = document.getElementById('pages');
const pagesValue = document.getElementById('pages-value');
const complexitySelect = document.getElementById('complexity');
const totalPrice = document.getElementById('total-price');

// Функция расчёта
function calculate() {
  const pages = parseInt(pagesInput.value); // количество страниц
  const pricePerPage = parseInt(complexitySelect.value); // цена за страницу
  
  const result = pages * pricePerPage;
  
  // Обновляем текст под ползунком
  pagesValue.textContent = pages + ' страница(ы)';
  
  // Форматируем цену: добавляем пробелы (например, 12 000 вместо 12000)
  totalPrice.textContent = new Intl.NumberFormat('ru-RU').format(result) + ' ₽';
}

// Слушаем изменения: если крутим ползунок ИЛИ меняем сложность
pagesInput.addEventListener('input', calculate);
complexitySelect.addEventListener('change', calculate);

// Запускаем расчёт один раз при загрузке страницы
calculate();

// Кнопка «Заказать расчёт» — плавно ведёт к контактам
const orderBtn = document.querySelector('#calculator .btn');

orderBtn.addEventListener('click', function() {
  document.getElementById('contacts').scrollIntoView({ behavior: 'smooth' });
});


// Плавное появление секций при скролле
const observer = new IntersectionObserver(function(entries) {
  entries.forEach(function(entry) {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible'); // секция доскроллилась — показываем
      observer.unobserve(entry.target);      // и больше не следим за ней
    }
  });
}, { threshold: 0.15 }); // сработает, когда видно 15% блока

document.querySelectorAll('.reveal').forEach(function(section) {
  observer.observe(section);
});
 // Кнопка «наверх»
const toTop = document.getElementById('toTop');

// Следим за прокруткой страницы
window.addEventListener('scroll', function() {
  // если прокрутили больше 400 пикселей — показываем кнопку
  if (window.scrollY > 400) {
    toTop.classList.add('show');
  } else {
    toTop.classList.remove('show');
  }
});

// По клику — плавно наверх
toTop.addEventListener('click', function() {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

// Переключение тёмной темы
const themeToggle = document.getElementById('themeToggle');

themeToggle.addEventListener('click', function() {
  document.body.classList.toggle('dark');

  // Запоминаем выбор и меняем иконку
  if (document.body.classList.contains('dark')) {
    localStorage.setItem('theme', 'dark');
    themeToggle.textContent = '☀️';
  } else {
    localStorage.setItem('theme', 'light');
    themeToggle.textContent = '🌙';
  }
});

// При загрузке страницы — проверяем, что выбрал пользователь в прошлый раз
if (localStorage.getItem('theme') === 'dark') {
  document.body.classList.add('dark');
  themeToggle.textContent = '☀️';
}