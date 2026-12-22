# Тиркабель — SPA (учебный проект ПП.01)

Сайт организации ООО ОК 01-ОК 09 «Тиркабель»: каталог электротоваров, корзина, заказы, новости, админ-панель.

**Стек:** React + TypeScript + Tailwind CSS + React Router + json-server.

## Запуск

```bash
npm install
npm run server   # json-server на http://localhost:3001
npm run dev      # Vite на http://localhost:5173
```

В двух терминалах (или `npx concurrently "npm run server" "npm run dev"`).

Сборка: `npm run build` → папка `dist/`.

## Тестовые аккаунты (демо)

| Роль   | Email                 | Пароль     |
|--------|-----------------------|------------|
| Админ  | admin@tirkabel.local  | Admin2026! |
| Юзер   | user@example.com      | User123!   |

Авторизация учебная: пользователи в `storeData.json`, сессия в `localStorage` (`tirkabel_auth_v1`).

## Защита админки

- Маршруты `/admin/*` обёрнуты в `ProtectedRoute` с `adminOnly`.
- Гости и обычные пользователи перенаправляются на `/login` или главную.
- Ссылка «Админ» в шапке видна только при `role === "admin"`.

## Данные

Файл `storeData.json`:

- `categories` — 3 плоские категории
- `products` — 10 товаров (кабель, автоматы, свет)
- `articles` — новости/статьи
- `orders` — заказы со статусами
- `users` — пользователи
- `stores` — магазины

Картинки: пути `/images/*.svg` (лёгкие плейсхолдеры в `public/images/`). В админке можно указать URL или путь к файлу в `public/`.

## Публикация на бесплатном хостинге

1. `npm run build`
2. Статику из `dist/` — на Netlify / Vercel / GitHub Pages.
3. Для API: либо перенести `storeData.json` на mock-API (например Mockoon), либо использовать статический JSON + localStorage для учебного демо без live CRUD, либо поднять json-server на Render/Railway.

Для защиты практики достаточно локального `npm run server` + `npm run dev`.

## Структура

```
src/
  api/          — httpClient, types, api
  components/   — Header, Footer, Layout, ProductCard, ProtectedRoute
  context/      — AuthContext, CartContext
  pages/        — витрина + admin/*
public/images/  — плейсхолдеры товаров
storeData.json  — БД json-server
```
