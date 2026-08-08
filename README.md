# 🌟 m0nic — Telegram 3D Profile Bot

Telegram-бот с интерактивным 3D-профилем, созданным с помощью Three.js.

## 🚀 Быстрый старт

### 1. Установка зависимостей

```bash
pip install -r requirements.txt
```

### 2. Настройка бота

1. Откройте [@BotFather](https://t.me/BotFather) в Telegram
2. Отправьте `/newbot`, следуйте инструкциям
3. Скопируйте токен бота
4. В файле `bot/main.py` замените `YOUR_BOT_TOKEN_HERE` на ваш токен

### 3. Запуск бота

```bash
python bot/main.py
```

### 4. Настройка Web App

Скопируйте `webapp/` на любой статический хостинг:
- **GitHub Pages** (бесплатно)
- **Netlify** (бесплатно)
- **Vercel** (бесплатно)

После публикации замените `WEB_APP_URL` в `bot/main.py` на ваш URL.

### 5. Привязка Web App к боту

1. Откройте [@BotFather](https://t.me/BotFather)
2. Выберите вашего бота → `Bot Settings` → `Menu Button` → `Configure Menu Button`
3. Отправьте URL вашего Web App

## 📁 Структура проекта

```
telegram-3d-bot/
├── bot/
│   └── main.py              # Бот на aiogram
├── webapp/
│   ├── index.html            # HTML-структура
│   ├── style.css             # Стили (тёмная тема, неон)
│   └── js/
│       ├── main.js           # Интеграция с Telegram Web App
│       ├── particles.js      # Фоновые частицы (Three.js)
│       └── scene.js          # 3D-карточка (Three.js)
└── requirements.txt
```

## ✨ Функционал

- **3D-карточка профиля** с Three.js — вращение мышью/тачем
- **Система частиц** на фоне с пульсацией
- **Неоновая тёмная тема** с фиолетовыми акцентами
- **Haptic feedback** на мобильных устройствах
- **3D Tilt-эффект** при наведении мыши
- **Адаптивный дизайн** для мобильных и десктопа
- **Интеграция с Telegram Web App SDK**

## 🎨 Кастомизация

### Изменить информацию о профиле

Откройте `webapp/index.html` и измените:
- `.name` — имя
- `.subtitle` — подзаголовок
- `.skill-tag` — навыки
- `.contact-*` — контакты

### Изменить цвета

В `webapp/style.css` замените цвета:
- `#7c5cff` — основной фиолетовый
- `#a78bfa` — светлый фиолетовый
- `#5b21b6` — тёмный фиолетовый

## 📝 Команды бота

| Команда   | Описание              |
|-----------|-----------------------|
| /start    | Главное меню          |
| /info     | Краткая информация    |
| /help     | Справка               |

## 🛠 Технологии

- **Backend:** Python 3.10+, aiogram 3.x
- **3D:** Three.js r128
- **Frontend:** HTML5, CSS3, Vanilla JS
- **Деплой:** GitHub Pages / Netlify / Vercel

## 📄 Лицензия

MIT
