# Сайт-каталог баєра (React + Vite + Tailwind)

```bash
npm install
npm run dev      # локальна розробка
npm run build    # готовий сайт у папці dist/
```

## Новий баєр
1. `src/config.ts` — назва, соцмережі, акаунт для замовлень, курс євро, доставка.
2. `src/data/products.json` — товари. Достатньо однієї ціни (`priceUah` або `priceEur`),
   друга порахується за курсом. Якщо вказані обидві, курс не застосовується.
3. `public/favicon.svg` — іконка; кольори та шрифти — `src/index.css`.

## Фото
Зараз стоять ілюстративні фото з Unsplash. Свої фото покладіть у `public/photos/`
і вкажіть `"image": "/photos/назва.jpg"`.
