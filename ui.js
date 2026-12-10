// Модуль интерфейса: создание списка категорий и карточек товаров.
const priceFormatter = new Intl.NumberFormat('ru-RU', {
  style: 'currency', currency: 'RUB', maximumFractionDigits: 0,
});

export function renderCategories(select, products) {
  const categories = [...new Set(products.map(product => product.category))];
  for (const category of categories) {
    const option = document.createElement('option');
    option.value = category;
    option.textContent = category;
    select.append(option);
  }
}

function createCard(product) {
  const card = document.createElement('article');
  card.className = 'product-card';
  card.dataset.id = product.id;
  card.dataset.price = product.price;

  const category = document.createElement('p');
  category.className = 'product-category';
  category.textContent = product.category;

  const name = document.createElement('h3');
  name.textContent = product.name;

  const price = document.createElement('p');
  price.className = 'product-price';
  price.textContent = priceFormatter.format(product.price);

  card.append(category, name, price);
  return card;
}

export function renderProducts(container, products, count) {
  container.replaceChildren();
  count.textContent = `Найдено: ${products.length}`;
  if (products.length === 0) {
    const empty = document.createElement('div');
    empty.className = 'empty-state';
    const title = document.createElement('h3');
    title.textContent = 'Товары не найдены';
    const hint = document.createElement('p');
    hint.textContent = 'Измените запрос или сбросьте фильтры.';
    empty.append(title, hint);
    container.append(empty);
    return;
  }
  const fragment = document.createDocumentFragment();
  for (const product of products) fragment.append(createCard(product));
  container.append(fragment);
}
