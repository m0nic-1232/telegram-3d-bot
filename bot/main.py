import os
from aiogram import Bot, Dispatcher, types
from aiogram.filters import Command
from aiogram.types import WebAppInfo, Message
from aiogram.utils.keyboard import ReplyKeyboardBuilder

# ============================================================
# КОНФИГУРАЦИЯ
# ============================================================
BOT_TOKEN = os.getenv("BOT_TOKEN", "8818430898:AAHtugX6y4ra9ZOCHytqylnqrsCFZDnI5PA")

# URL вашего Web App (после публикации на GitHub Pages или хостинге)
WEB_APP_URL = "https://your-username.github.io/telegram-3d-bot/"

# ============================================================
# БОТ
# ============================================================
bot = Bot(token=BOT_TOKEN)
dp = Dispatcher()


@dp.message(Command("start"))
async def cmd_start(message: Message):
    keyboard = ReplyKeyboardBuilder()
    keyboard.button(
        text="🌟 Открыть 3D-профиль",
        web_app=WebAppInfo(url=WEB_APP_URL)
    )
    keyboard.button(text="📬 Связаться со мной")
    keyboard.adjust(1, 1)

    await message.answer(
        "👋 Привет! Меня зовут **m0nic**.\n\n"
        "Нажмите кнопку ниже, чтобы увидеть мой "
        "интерактивный 3D-профиль в Telegram Web App.",
        parse_mode="Markdown",
        reply_markup=keyboard.as_markup(),
    )


@dp.message(Command("info"))
async def cmd_info(message: Message):
    await message.answer(
        "📌 **m0nic**\n\n"
        "Разработчик. Создаю интересные проекты "
        "и экспериментирую с технологиями.\n\n"
        "🔗 Используйте /start для навигации."
    )


@dp.message(Command("help"))
async def cmd_help(message: Message):
    await message.answer(
        "📖 **Справка**\n\n"
        "/start — Главное меню\n"
        "/info — Краткая информация\n"
        "/help — Эта справка"
    )


async def main():
    print("🤖 Бот запущен... Нажмите Ctrl+C для остановки.")
    await dp.start_polling(bot)


if __name__ == "__main__":
    import asyncio
    asyncio.run(main())
