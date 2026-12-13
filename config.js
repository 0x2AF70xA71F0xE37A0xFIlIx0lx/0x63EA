/**
 * ============================================================================
 *  MASSIVE — Единый файл конфигурации сайта
 * ============================================================================
 *  Меняй ссылки, цены и статусы прямо здесь — сайт подхватит всё автоматически.
 *  Когда запустишь VPS и Telegram-бота:
 *    1. Впиши реальные ссылки в `links`.
 *    2. Поставь `ready: true` для скачивания и бота.
 *    3. При необходимости скорректируй цены в `plans`.
 * ============================================================================
 */
window.MASSIVE_CONFIG = {
  brand: {
    name: "MASSIVE",
    version: "1.0",
    gameVersion: "Minecraft 1.1.5",
    platform: "Windows 10 / 11 (x64)",
    year: "2026"
  },

  links: {
    // Ссылка на скачивание единого лаунчера / клиента (Free + Pro в одном билде)
    download: {
      url: "", // например: "https://cdn.massive-client.ru/MASSIVE-Setup.exe"
      ready: false
    },

    // Telegram-бот для покупки Pro-ключей, проверки подписки и сброса HWID
    telegramBot: {
      url: "", // например: "https://t.me/massive_client_bot"
      ready: false
    },

    // Соцсети и поддержка (оставь "" если хочешь скрыть ссылку)
    telegramChannel: "https://t.me/massive_news",
    discord: "https://discord.gg/massive",
    support: "https://t.me/massive_support",

    // Задел под будущий VPS API (статус сервера, онлайн и т.д.)
    vpsApiBase: "" // например: "https://api.massive-client.ru/v1"
  },

  plans: {
    free: {
      priceRub: 0,
      priceUsd: 0
    },
    pro30: {
      days: 30,
      priceRub: 299,
      oldPriceRub: 399,
      priceUsd: 3.5,
      botStartParam: "buy_pro_30" // итоговая ссылка: <telegramBot.url>?start=buy_pro_30
    },
    pro60: {
      days: 60,
      priceRub: 499,
      oldPriceRub: 699,
      priceUsd: 5.9,
      botStartParam: "buy_pro_60" // итоговая ссылка: <telegramBot.url>?start=buy_pro_60
    }
  },

  hwid: {
    resetCooldownDays: 7 // инфо в FAQ/карточках о сбросе HWID
  },

  payments: [
    { id: "sbp", labelRu: "СБП", labelEn: "SBP" },
    { id: "rollypay", labelRu: "RollyPay", labelEn: "RollyPay" },
    { id: "crypto", labelRu: "Криптовалюта (USDT / TON / BTC)", labelEn: "Crypto (USDT / TON / BTC)" }
  ]
};
