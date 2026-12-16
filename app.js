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