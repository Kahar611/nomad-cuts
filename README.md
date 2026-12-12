# NOMAD CUTS — Премиальный барбершоп в Алматы (Real-Time Booking + RBAC)

Современный лендинг и система онлайн-записи в реальном времени для мужского барбершопа в Казахстане (эстетика Dark Luxury / Neo-Brutalism, палитра `#0B0B0D` / `#141418` / `#D4A359`).

## Возможности
- **Ролевая система доступа (RBAC):**
  - **Администратор (Владелец):** управление барберами (создание, редактирование, каскадное удаление), массовый конструктор услуг с индивидуальными ценами для каждого мастера, управление записями, финансовый учёт (выручка, зарплата барберов по `%`, экспорт `.csv` для Excel) и смена доступа админа.
  - **Барбер (Мастер):** личный кабинет только со своими записями, сменой статусов (`Выполнено` / `Отменить`), кнопкой `WhatsApp клиенту`, управлением своими услугами и ценами в `₸`, счётчиком личного заработка и сменой собственного пароля.
- **Индивидуальные услуги и цены:** При выборе барбера на Шаге 1 онлайн-записи подгружаются только его активные услуги и актуальные цены в тенге.
- **Real-Time синхронизация (`onSnapshot`):** Firebase Firestore с автоинициализацией из `config.js` и защитой от двойной брони (`${barberId}_${date}_${time}` + транзакция). Без ключей Firebase работает в демо-режиме через `localStorage` + `BroadcastChannel`.
- **Точное время Алматы (`Asia/Almaty`, UTC+5):** Автоматическая блокировка прошедших слотов текущего дня.

---

## Тестовые данные для входа (по умолчанию из `config.js`)

Откройте панель через кнопку **«Вход для мастеров / Админ-панель»** в футере:

| Роль | Вкладка | Логин (ник) | Пароль |
|------|---------|-------------|--------|
| **Администратор (Владелец)** | Вход как Администратор | `admin` | `admin123` |
| **Топ-барбер (Азамат)** | Вход как Барбер | `azamat` | `123` |
| **Старший барбер (Тимур)** | Вход как Барбер | `timur` | `123` |
| **Барбер (Данияр)** | Вход как Барбер | `daniyar` | `123` |

*(Сессия сохраняется в `sessionStorage` до нажатия кнопки «Выйти».)*

---

## Структура коллекций Firebase Firestore

При первом запуске с подключённым Firebase коллекции инициализируются автоматически из `config.js`:

1. **`admins`** — учётные данные владельца (`id: "owner"`, `login`, `password`).
2. **`barbers`** — профили мастеров (`id`, `nameRu`, `nameKz`, `roleRu`, `roleKz`, `expYears`, `photo`, `login`, `password`, `tgChatId`, `whatsapp`, `commission`, `isActive`).
3. **`barber_services`** — привязка услуг и цен к конкретному барберу (`id: "${barberId}__${serviceId}"`, `barberId`, `serviceId`, `nameRu`, `nameKz`, `price`, `durationMin`, `isActive`).
4. **`bookings`** — записи клиентов (`id: "${barberId}_${date}_${time}"`, `status: "pending" | "completed" | "cancelled"`, `price`, `clientName`, `clientPhone`).
5. **`blockedSlots`** — вручную закрытые окна (`id: "${barberId}_${date}_${time}"`).

---

## Быстрый старт и настройка за 3 минуты

### 1. Firebase Firestore
1. Перейдите в [Firebase Console](https://console.firebase.google.com/) → **Add project**.
2. Откройте **Build → Firestore Database → Create database** (режим **Start in test mode**).
3. В **Project Settings → Your apps → Web (`</>`)** скопируйте `firebaseConfig` в `config.js`.

### 2. Telegram Bot (`@BotFather`) и Green-API (WhatsApp)
- Токен бота от `@BotFather` вставьте в `CONFIG.TELEGRAM.BOT_TOKEN`, а `chat_id` — в `DEFAULT_CHAT_ID` или в профиль мастера.
- Для фоновых WhatsApp-уведомлений вставьте `ID_INSTANCE` и `API_TOKEN_INSTANCE` из [green-api.com](https://green-api.com/) в `CONFIG.GREEN_API`.

### 3. Локальный запуск
```bash
python -m http.server 8080
```
Откройте `http://localhost:8080` в браузере.
