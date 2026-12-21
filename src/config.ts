// Усі налаштування магазину. Щоб зробити сайт для іншого баєра, змініть
// цей файл, src/data/products.json та public/favicon.svg.
export const config = {
  // Назва: основна частина та "рукописна" (як на логотипі)
  nameMain: 'DROZD',
  nameScript: 'SHOP',
  description: 'Оригінальні кросівки, одяг та аксесуари. Під замовлення та з наявності.',
  city: 'Рівне',

  instagramUrl: 'https://www.instagram.com/drozdshop.ua/',
  telegramUrl: 'https://t.me/drozdshopp', // канал (кнопка в шапці)

  // Куди летять замовлення
  telegramOrderUser: 'drozdshoptgk', // username менеджера без @
  instagramUser: 'drozdshop.ua', // відкриває Direct

  // Курс: скільки гривень за 1 євро
  eurRate: 48.4,

  delivery: {
    inStock: 'Відправка в день замовлення. Самовивіз із шоуруму в м. Рівне.',
    preOrder: 'Під замовлення: орієнтовно 10–18 робочих днів. Ціна «під ключ».',
  },
}
