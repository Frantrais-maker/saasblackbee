# Backend (Express) — Telegram Mini App

## Запуск локально
```bash
cd backend
npm i
cp .env.example .env   # вставьте BOT_TOKEN от @BotFather
npm run dev
```

Сервер слушает порт `PORT` (по умолчанию 8080).

## Эндпоинты
- `POST /api/auth/telegram` — проверяет `initData` от Mini App по HMAC.
- `GET  /api/products/mock` — моковые товары.
- `GET  /api/ads/mock` — моковые рекламные кампании.
- `POST /api/settings/keys` — сохранение API-ключей маркетплейсов.

## В проде
- Добавьте БД и хранилище секретов.
- Внедрите валидацию initData по сроку (auth_date).
- Логируйте и ограничивайте частоту запросов.
