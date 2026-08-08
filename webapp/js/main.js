// ============================================================
// main.js — Инициализация и интеграция с Telegram Web App
// ============================================================

(function () {
  // Telegram Web App
  const tg = window.Telegram && window.Telegram.WebApp;

  if (tg) {
    tg.ready();
    tg.expand();

    // Применяем цвета темы Telegram
    const theme = tg.themeParams;
    if (theme.bg_color) {
      document.body.style.background = theme.bg_color;
    }
    if (theme.text_color) {
      document.body.style.color = theme.text_color;
    }

    // Кнопка MainButton
    tg.MainButton.setText('🌐 Открыть сайт m0nic');
    tg.MainButton.onClick(() => {
      tg.openTelegramLink('https://t.me/m0nic');
    });

    // Показываем MainButton через 2 секунды
    setTimeout(() => {
      tg.MainButton.show();
    }, 2000);
  }

  // --- Haptic feedback при касании карточки ---
  const card = document.getElementById('profile-card');
  if (card && tg) {
    card.addEventListener('mousedown', () => {
      if (tg.HapticFeedback) tg.HapticFeedback.impactOccurred('light');
    });
    card.addEventListener('touchstart', () => {
      if (tg.HapticFeedback) tg.HapticFeedback.impactOccurred('light');
    }, { passive: true });
  }

  // --- 3D Tilt эффект на CSS для карточки ---
  if (card) {
    document.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;

      const deltaX = (e.clientX - centerX) / (window.innerWidth / 2);
      const deltaY = (e.clientY - centerY) / (window.innerHeight / 2);

      const dist = Math.sqrt(
        (e.clientX - centerX) ** 2 + (e.clientY - centerY) ** 2
      );

      if (dist < 400) {
        const rotateY = deltaX * 8;
        const rotateX = -deltaY * 8;
        card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.02)`;
        card.style.boxShadow = `
          ${-deltaX * 20}px ${deltaY * 20}px 40px rgba(120, 80, 255, 0.2),
          0 0 60px rgba(120, 80, 255, 0.1)
        `;
      } else {
        card.style.transform = '';
        card.style.boxShadow = '';
      }
    });

    document.addEventListener('mouseleave', () => {
      card.style.transform = '';
      card.style.boxShadow = '';
    });

    // Мобильный тач-tilt
    if (window.DeviceOrientationEvent) {
      window.addEventListener('deviceorientation', (e) => {
        const rotateY = (e.gamma || 0) * 0.3;
        const rotateX = (e.beta || 0) * 0.3 - 15;
        card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
      });
    }
  }

  // --- Закрытие Web App по свайпу вниз (опционально) ---
  let touchStartY = 0;
  document.addEventListener('touchstart', (e) => {
    touchStartY = e.touches[0].clientY;
  }, { passive: true });

  document.addEventListener('touchend', (e) => {
    const touchEndY = e.changedTouches[0].clientY;
    if (touchEndY - touchStartY > 150 && touchStartY < 50) {
      // Свайп вниз с верха — закрыть
      if (tg) tg.close();
    }
  }, { passive: true });

  console.log('🚀 m0nic 3D Profile loaded successfully!');
})();
