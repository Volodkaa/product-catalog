import { products } from './data.js';
import { renderCategories, renderProducts } from './ui.js';

// Главный модуль: получает состояние фильтров и обновляет каталог.
const search = document.querySelector('#search');
const category = document.querySelector('#category');
const sort = document.querySelector('#sort');
const reset = document.querySelector('#reset');
const catalog = document.querySelector('#catalog');
const count = document.querySelector('#count');

function updateCatalog() {
  const query = search.value.trim().toLowerCase();
  const selectedCategory = category.value;

  // Поиск и фильтр применяются одновременно к исходному массиву.
  const result = products.filter(product => {
    const matchesSearch = product.name.toLowerCase().includes(query);
    const matchesCategory = selectedCategory === 'all' || product.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  // Сортируется новый массив, поэтому исходные данные не изменяются.
  if (sort.value === 'asc') result.sort((a, b) => a.price - b.price);
  if (sort.value === 'desc') result.sort((a, b) => b.price - a.price);

  renderProducts(catalog, result, count);
}

renderCategories(category, products);
search.addEventListener('input', updateCatalog);
category.addEventListener('change', updateCatalog);
sort.addEventListener('change', updateCatalog);
reset.addEventListener('click', () => {
  search.value = '';
  category.value = 'all';
  sort.value = 'default';
  updateCatalog();
  search.focus();
});

updateCatalog();
