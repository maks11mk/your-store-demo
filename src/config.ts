// Усі налаштування магазину. Щоб зробити сайт для іншого баєра, змініть
// цей файл, src/data/products.json та public/favicon.svg.
const city = 'Ваше місто'

export const config = {
  // Стандартна назва. Інша назва для конкретного клієнта: ?name=KICKS%20HUB
  // Останнє слово в шапці пишеться "рукописним" шрифтом
  name: 'YOUR STORE',
  description: 'Демо-каталог для вашого магазину',
  city,

  instagramUrl: 'https://www.instagram.com/maks11mk/',
  telegramUrl: 'https://t.me/maks11mk', // кнопка в шапці

  // Куди летять замовлення
  telegramOrderUser: 'maks11mk', // username без @
  instagramUser: 'maks11mk', // відкриває Direct
  orderMessage:
    'Привіт! Тестую ваш демо-каталог. Хочу дізнатися умови та ціну розробки такого сайту для свого магазину.',

  // Курс: скільки гривень за 1 євро
  eurRate: 48.4,

  delivery: {
    inStock: `Відправка в день замовлення. Самовивіз із шоуруму (${city}).`,
    preOrder: 'Під замовлення: орієнтовно 10–18 робочих днів. Ціна «під ключ».',
  },
}
