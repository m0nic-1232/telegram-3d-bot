// ============================================================
// main.js — Интеграция с Telegram Web App
// ============================================================

(function () {
  const tg = window.Telegram && window.Telegram.WebApp;

  if (tg) {
    tg.ready();
    tg.expand();

    const theme = tg.themeParams;
    if (theme.bg_color) {
      document.body.style.background = theme.bg_color;
    }
    if (theme.text_color) {
      document.body.style.color = theme.text_color;
    }

    tg.MainButton.setText('🌐 Открыть сайт');
    tg.MainButton.onClick(() => {
      tg.openTelegramLink('https://t.me/m0nic');
    });

    setTimeout(() => tg.MainButton.show(), 2000);
  }

  // Haptic feedback
  const card = document.getElementById('profile-card');
  if (card && tg && tg.HapticFeedback) {
    card.addEventListener('touchstart', () => {
      tg.HapticFeedback.impactOccurred('light');
    }, { passive: true });
  }

  // Закрытие по свайпу вниз
  let touchStartY = 0;
  document.addEventListener('touchstart', (e) => {
    touchStartY = e.touches[0].clientY;
  }, { passive: true });

  document.addEventListener('touchend', (e) => {
    const touchEndY = e.changedTouches[0].clientY;
    if (touchEndY - touchStartY > 150 && touchStartY < 50) {
      if (tg) tg.close();
    }
  }, { passive: true });

  console.log('🚀 m0nic 3D Profile loaded!');
})();
