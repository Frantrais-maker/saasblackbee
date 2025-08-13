# Telegram Mini App — Marketplace Manager (From Scratch)

## Быстрый старт (локально)

### 1) Backend
```bash
cd backend
npm i
cp .env.example .env   # вставьте BOT_TOKEN от @BotFather
npm run dev
```

### 2) Frontend (dev)
В новой вкладке терминала:
```bash
cd ../frontend
npm i
npm run dev
```
Откройте http://localhost:5173 — для локальной разработки вне Telegram.

### 3) Сборка фронта и отдача бэкендом
```bash
npm run build
# скопируйте папку frontend/dist на сервер рядом с backend
# backend автоматически начнёт отдавать статику из frontend/dist
```

## Привязка Mini App к боту
1. Создайте бота в **@BotFather**, скопируйте токен в `backend/.env` → `BOT_TOKEN`.
2. Задеплойте бэкенд на HTTPS-домен (Render/VPS).
3. В @BotFather: `/setdomain` → укажите домен фронтенда (тот же домен, где доступен dist).
4. Добавьте кнопку Mini App в меню бота (клавиатура с web_app указывается из вашего кода-бота или вручную).

## Важно
- В проде валидируйте срок действия `auth_date` из initData (например, не старше 1-2 минут).
- Для реальных интеграций добавьте БД и шифрование ключей.
