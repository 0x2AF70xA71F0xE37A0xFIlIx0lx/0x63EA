(() => {
  "use strict";

  const cfg = window.MASSIVE_CONFIG || {};

  // ==================== TRANSLATIONS (RU / EN) ====================
  const I18N = {
    ru: {
      "nav.home": "Главная",
      "nav.features": "Возможности",
      "nav.compare": "Free / Pro",
      "nav.pricing": "Тарифы",
      "nav.faq": "FAQ",
      "nav.cta": "Приобрести",

      "hero.title1": "Твоё преимущество",
      "hero.title2": "в каждом сражении.",
      "hero.subtitle":
        "Нативный C++ клиент для Minecraft Bedrock 1.1.5 с чистым интерфейсом, стабильным FPS и гибкой настройкой. Единый билд: начни бесплатно на Free или открой максимум возможностей с Pro.",
      "hero.buy": "Приобрести Pro",
      "hero.download": "Скачать Free",

      "showcase.esp": "ESP & Визуалы",
      "showcase.combat": "Combat & Модули",

      "metrics.engine": "Нативный рендер без лагов",
      "metrics.build": "Один клиент для всех версий",
      "metrics.hwid": "Защита и сброс привязки",
      "metrics.bot": "Автовыдача ключей 24/7",

      "features.kicker": "Возможности",
      "features.title": "Создан для скорости и контроля",
      "features.desc":
        "Продуманная архитектура на C++, минимальная нагрузка на систему и аккуратный визуальный стиль.",
      "features.f1.title": "Нативный C++ и DirectX 11",
      "features.f1.desc":
        "Клиент написан на чистом C++ с отрисовкой поверх DX11 — плавный интерфейс и высокий FPS даже в нагруженных замесах.",
      "features.f2.title": "Единый билд: Free и Pro",
      "features.f2.desc":
        "Не нужно скачивать отдельные версии. Установи один файл, пользуйся Free-функционалом и разблокируй Pro вводом ключа.",
      "features.f3.title": "Визуалы, HUD и Косметика",
      "features.f3.desc":
        "ESP, Chams, NameTags, Waypoints с сохранением в файл, интерактивный редактор Keystrokes, Watermark и анимированные 3D-плащи.",
      "features.f4.title": "Тонкая настройка PvP",
      "features.f4.desc":
        "Гибкие модули Combat и Movement с профилями конфигов: быстрое переключение биндов и настроек под разные режимы.",
      "features.f5.title": "Удобная HWID-система",
      "features.f5.desc":
        "Привязка ключа к устройству защищает подписку, а при смене железа или ПК привязку можно сбросить через Telegram-бота.",
      "features.f6.title": "Быстрый старт и обновления",
      "features.f6.desc":
        "Встроенные улучшения вроде AltTabFix и FastJoin, автоматическая проверка версии и постоянное развитие функционала.",

      "compare.kicker": "Единый клиент",
      "compare.title": "Free и Pro в одном файле",
      "compare.desc":
        "Оцени интерфейс и оптимизацию бесплатно, а когда понадобится полный арсенал — активируй Pro-ключ без переустановки клиента.",
      "compare.free.title": "Базовая версия",
      "compare.free.sub":
        "Для комфортной игры, теста интерфейса и базовых визуалов без ограничений по времени.",
      "compare.free.i1": "Единый C++ билд под Minecraft 1.1.5",
      "compare.free.i2": "HUD-модули: Watermark, Keystrokes, ArrayList, Notifications",
      "compare.free.i3": "Базовые утилиты оптимизации (AltTabFix, FastJoin, Waypoints)",
      "compare.free.i4": "Система сохранения и загрузки конфигов",
      "compare.free.i5": "Расширенные Combat и Movement модули",
      "compare.free.i6": "Полный пакет ESP, Chams и эксклюзивная косметика",

      "compare.pro.title": "Полный доступ",
      "compare.pro.sub":
        "Все модули клиента, приватные функции, приоритетные обновления и защита по HWID.",
      "compare.pro.i1": "Всё из бесплатной версии Free",
      "compare.pro.i2": "Полный доступ к Combat, Movement и вспомогательным модулям",
      "compare.pro.i3": "Расширенный ESP, Chams сквозь стены и SeeInvisibles",
      "compare.pro.i4": "Полная коллекция 3D-плащей и косметики",
      "compare.pro.i5": "Облачная проверка ключа на выделенном сервере",
      "compare.pro.i6": "Привязка HWID с возможностью сброса в Telegram-боте",

      "pricing.kicker": "Тарифы",
      "pricing.title": "Выбери свой формат доступа",
      "pricing.desc":
        "Ключи Pro выдаются мгновенно после оплаты в Telegram-боте и активируются прямо внутри клиента.",
      "pricing.free.badge": "Навсегда",
      "pricing.free.sub": "Бесплатный старт без ключа и регистрации",
      "pricing.free.period": "/ бессрочно",
      "pricing.free.f1": "Единый клиент MASSIVE",
      "pricing.free.f2": "HUD: Watermark, Keystrokes, Waypoints",
      "pricing.free.f3": "Локальные конфиги и AltTabFix",
      "pricing.free.f4": "Мгновенный апгрейд до Pro в любой момент",
      "pricing.free.cta": "Скачать клиент",

      "pricing.pro30.name": "Pro · 30 дней",
      "pricing.pro30.badge": "Популярный",
      "pricing.pro30.sub": "Оптимальный выбор на месяц активной игры",
      "pricing.pro30.period": "/ 30 дней",
      "pricing.pro30.f1": "Все модули Combat, Movement, ESP и Chams",
      "pricing.pro30.f2": "Все анимированные 3D-плащи и косметика",
      "pricing.pro30.f3": "Ключ с HWID-привязкой и сбросом",
      "pricing.pro30.f4": "Мгновенная выдача в Telegram-боте",

      "pricing.pro60.name": "Pro · 60 дней",
      "pricing.pro60.badge": "Выгоднее",
      "pricing.pro60.sub": "Два месяца полного доступа со скидкой",
      "pricing.pro60.period": "/ 60 дней",
      "pricing.pro60.f1": "Полный функционал MASSIVE Pro на 60 дней",
      "pricing.pro60.f2": "Сниженная цена за месяц использования",
      "pricing.pro60.f3": "Ключ с HWID-привязкой и сбросом",
      "pricing.pro60.f4": "Приоритетная поддержка в Telegram",

      "pricing.buyBot": "Купить в Telegram",
      "pricing.paymentsLabel": "Способы оплаты в Telegram-боте:",

      "steps.s1.title": "Скачай единый клиент",
      "steps.s1.desc":
        "Загрузи один актуальный билд MASSIVE для Minecraft Bedrock 1.1.5 (Windows x64).",
      "steps.s2.title": "Выбери Free или Pro-ключ",
      "steps.s2.desc":
        "Запусти бесплатную версию сразу или приобрети ключ на 30 / 60 дней через Telegram-бота.",
      "steps.s3.title": "Настрой и играй",
      "steps.s3.desc":
        "Открой ClickGUI, загрузи или создай свой конфиг и играй с максимальным комфортом.",

      "faq.title": "Частые вопросы",
      "faq.q1.q": "Нужно ли скачивать отдельный файл после покупки Pro?",
      "faq.q1.a":
        "Нет. MASSIVE поставляется как единый клиентский билд. Вы скачиваете один файл, пользуетесь Free-версией, а при вводе Pro-ключа автоматически разблокируются все дополнительные модули и косметика.",
      "faq.q2.q": "Как проходит покупка и какими способами можно оплатить?",
      "faq.q2.a":
        "Оформление подписки на 30 или 60 дней происходит автоматически в нашем Telegram-боте. Поддерживаются СБП, RollyPay и криптовалюта. Сразу после подтверждения оплаты бот отправит ключ активации.",
      "faq.q3.q": "Как работает привязка HWID и можно ли её сбросить?",
      "faq.q3.a":
        "При первой активации ключ привязывается к идентификатору вашего ПК (HWID) на нашем сервере. Если вы обновили комплектующие или перешли на другой компьютер, сбросить HWID можно напрямую через Telegram-бота или поддержку.",
      "faq.q4.q": "Какие версии игры и ОС поддерживаются?",
      "faq.q4.a":
        "Клиент разработан для Minecraft Bedrock Edition 1.1.5 на Windows 10 и Windows 11 (64-bit) с поддержкой DirectX 11.",

      "footer.note":
        "Нативный клиент для Minecraft Bedrock 1.1.5. Не является официальным продуктом Mojang AB.",

      "modal.soonBadge": "Скоро запуск",
      "modal.downloadTitle": "Ссылка на скачивание готовится",
      "modal.downloadText":
        "Релизный билд скоро станет доступен для прямой загрузки. Подпишись на Telegram-канал, чтобы не пропустить старт.",
      "modal.botTitle": "Telegram-бот в разработке",
      "modal.botText":
        "Автоматическая продажа Pro-ключей (СБП, RollyPay, криптовалюта) и проверка HWID откроются сразу после запуска сервера.",
      "modal.openChannel": "Перейти в Telegram",
      "modal.close": "Понятно"
    },

    en: {
      "nav.home": "Home",
      "nav.features": "Features",
      "nav.compare": "Free / Pro",
      "nav.pricing": "Pricing",
      "nav.faq": "FAQ",
      "nav.cta": "Get Pro",

      "hero.title1": "Your edge",
      "hero.title2": "in every battle.",
      "hero.subtitle":
        "A native C++ client for Minecraft Bedrock 1.1.5 featuring a clean UI, locked-in FPS and deep customization. One unified build: start free or unlock full Pro access anytime.",
      "hero.buy": "Get Pro",
      "hero.download": "Download Free",

      "showcase.esp": "ESP & Visuals",
      "showcase.combat": "Combat & Modules",

      "metrics.engine": "Native lag-free rendering",
      "metrics.build": "Single unified build",
      "metrics.hwid": "Lock & reset support",
      "metrics.bot": "24/7 instant key delivery",

      "features.kicker": "Features",
      "features.title": "Built for speed and precision",
      "features.desc":
        "Clean C++ architecture, minimal system footprint and a crisp modern interface.",
      "features.f1.title": "Native C++ & DirectX 11",
      "features.f1.desc":
        "Written in pure C++ with a direct DX11 overlay — smooth animations and stable FPS even in intense PvP fights.",
      "features.f2.title": "Unified Free + Pro Build",
      "features.f2.desc":
        "No separate installers needed. Download once, use Free modules immediately, and unlock Pro with a license key.",
      "features.f3.title": "Visuals, HUD & Cosmetics",
      "features.f3.desc":
        "ESP, Chams, NameTags, persistent Waypoints, interactive Keystrokes editor, Watermark and animated 3D capes.",
      "features.f4.title": "Fine-Tuned PvP Modules",
      "features.f4.desc":
        "Flexible Combat and Movement settings with local config profiles to switch setups in seconds.",
      "features.f5.title": "Smart HWID Protection",
      "features.f5.desc":
        "Keys bind to your PC hardware ID for security, with convenient HWID resets via our Telegram bot when upgrading.",
      "features.f6.title": "Fast Launch & Updates",
      "features.f6.desc":
        "Built-in quality-of-life enhancements like AltTabFix and FastJoin plus ongoing feature updates.",

      "compare.kicker": "Unified Build",
      "compare.title": "Free and Pro in one client",
      "compare.desc":
        "Try the UI and performance for free, then activate a Pro key whenever you want the complete feature set.",
      "compare.free.title": "Starter Edition",
      "compare.free.sub":
        "Great for everyday play, clean HUD visuals and testing the client with no time limits.",
      "compare.free.i1": "Unified C++ build for Minecraft 1.1.5",
      "compare.free.i2": "HUD suite: Watermark, Keystrokes, ArrayList, Notifications",
      "compare.free.i3": "Core utilities (AltTabFix, FastJoin, Waypoints)",
      "compare.free.i4": "Config save & load manager",
      "compare.free.i5": "Advanced Combat & Movement modules",
      "compare.free.i6": "Full ESP, Chams & exclusive 3D cosmetics",

      "compare.pro.title": "Full Access",
      "compare.pro.sub":
        "Every module unlocked, priority updates, server-side key verification and HWID reset support.",
      "compare.pro.i1": "Everything included in Free",
      "compare.pro.i2": "Full Combat, Movement and utility suite",
      "compare.pro.i3": "Advanced ESP, wallhack Chams & SeeInvisibles",
      "compare.pro.i4": "Complete collection of animated 3D capes",
      "compare.pro.i5": "Dedicated server license verification",
      "compare.pro.i6": "HWID binding with Telegram bot reset option",

      "pricing.kicker": "Pricing",
      "pricing.title": "Choose your access plan",
      "pricing.desc":
        "Pro license keys are delivered automatically via our Telegram bot and activate directly inside the client.",
      "pricing.free.badge": "Forever",
      "pricing.free.sub": "Free start with no key or registration required",
      "pricing.free.period": "/ forever",
      "pricing.free.f1": "Unified MASSIVE client build",
      "pricing.free.f2": "HUD: Watermark, Keystrokes, Waypoints",
      "pricing.free.f3": "Local configs & AltTabFix",
      "pricing.free.f4": "Upgrade to Pro anytime without reinstalling",
      "pricing.free.cta": "Download Client",

      "pricing.pro30.name": "Pro · 30 Days",
      "pricing.pro30.badge": "Popular",
      "pricing.pro30.sub": "Best choice for a full month of gameplay",
      "pricing.pro30.period": "/ 30 days",
      "pricing.pro30.f1": "All Combat, Movement, ESP & Chams modules",
      "pricing.pro30.f2": "All animated 3D capes & cosmetics",
      "pricing.pro30.f3": "HWID-bound key with reset support",
      "pricing.pro30.f4": "Instant delivery via Telegram bot",

      "pricing.pro60.name": "Pro · 60 Days",
      "pricing.pro60.badge": "Best Value",
      "pricing.pro60.sub": "Two months of full Pro access at a discount",
      "pricing.pro60.period": "/ 60 days",
      "pricing.pro60.f1": "Full MASSIVE Pro access for 60 days",
      "pricing.pro60.f2": "Lower monthly cost",
      "pricing.pro60.f3": "HWID-bound key with reset support",
      "pricing.pro60.f4": "Priority Telegram support",

      "pricing.buyBot": "Buy in Telegram",
      "pricing.paymentsLabel": "Supported payment methods in Telegram bot:",

      "steps.s1.title": "Download unified client",
      "steps.s1.desc":
        "Grab the single MASSIVE build for Minecraft Bedrock 1.1.5 (Windows x64).",
      "steps.s2.title": "Pick Free or Pro key",
      "steps.s2.desc":
        "Play Free immediately or purchase a 30 / 60-day Pro key via our Telegram bot.",
      "steps.s3.title": "Configure & play",
      "steps.s3.desc":
        "Open ClickGUI, load or tune your config and enjoy smooth performance.",

      "faq.title": "Frequently Asked Questions",
      "faq.q1.q": "Do I need a different download after buying Pro?",
      "faq.q1.a":
        "No. MASSIVE uses a single unified build. Entering your Pro key inside the client immediately unlocks all Pro modules and cosmetics.",
      "faq.q2.q": "How do I buy Pro and what payment methods work?",
      "faq.q2.a":
        "30-day and 60-day subscriptions are handled automatically by our Telegram bot with SBP, RollyPay and cryptocurrency payments.",
      "faq.q3.q": "How does HWID binding and reset work?",
      "faq.q3.a":
        "On first activation your key binds to your PC's HWID on our server. If you upgrade hardware or switch PCs, you can reset your HWID through the Telegram bot or support.",
      "faq.q4.q": "Which game version and OS are supported?",
      "faq.q4.a":
        "MASSIVE is built for Minecraft Bedrock Edition 1.1.5 on 64-bit Windows 10 and Windows 11 with DirectX 11.",

      "footer.note":
        "Native client for Minecraft Bedrock 1.1.5. Not an official Mojang AB product.",

      "modal.soonBadge": "Launching Soon",
      "modal.downloadTitle": "Download link is being prepared",
      "modal.downloadText":
        "The public build will be available for direct download shortly. Join our Telegram channel for launch updates.",
      "modal.botTitle": "Telegram bot is coming soon",
      "modal.botText":
        "Automated Pro key purchases (SBP, RollyPay, Crypto) and HWID verification will go live once the server launches.",
      "modal.openChannel": "Open Telegram",
      "modal.close": "Got it"
    }
  };

  let currentLang = localStorage.getItem("massive_lang") || "ru";
  if (!I18N[currentLang]) currentLang = "ru";

  const t = (key) => (I18N[currentLang] && I18N[currentLang][key]) || key;

  function formatPrice(planKey) {
    const p = cfg.plans && cfg.plans[planKey];
    if (!p) return "—";
    if (currentLang === "en") {
      return p.priceUsd === 0 ? "$0" : `$${p.priceUsd}`;
    }
    return `${p.priceRub} ₽`;
  }

  function formatOldPrice(planKey) {
    const p = cfg.plans && cfg.plans[planKey];
    if (!p || !p.oldPriceRub) return "";
    if (currentLang === "en") {
      const oldUsd = Math.round((p.priceUsd * 1.35) * 2) / 2;
      return `$${oldUsd}`;
    }
    return `${p.oldPriceRub} ₽`;
  }

  function applyConfigAndLanguage() {
    document.documentElement.lang = currentLang;

    // Text translations
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (key) el.textContent = t(key);
    });

    // Brand meta
    const brandName = (cfg.brand && cfg.brand.name) || "MASSIVE";
    const version = (cfg.brand && cfg.brand.version) || "1.0";
    const gameVer = (cfg.brand && cfg.brand.gameVersion) || "Minecraft 1.1.5";
    const year = (cfg.brand && cfg.brand.year) || "2026";
    const platform = (cfg.brand && cfg.brand.platform) || "Windows 10 / 11 (x64)";

    document.querySelectorAll('[data-cfg="brand.name"]').forEach((el) => {
      el.textContent = brandName;
    });

    const heroMeta = document.getElementById("heroMeta");
    if (heroMeta) heroMeta.textContent = `${brandName} ${version} · ${gameVer}`;

    const footerCopy = document.getElementById("footerCopy");
    if (footerCopy) {
      footerCopy.textContent =
        currentLang === "en"
          ? `© ${year} ${brandName}. All rights reserved.`
          : `© ${year} ${brandName}. Все права защищены.`;
    }

    const footerPlatform = document.getElementById("footerPlatform");
    if (footerPlatform) footerPlatform.textContent = `${platform} · DirectX 11`;

    // Prices
    document.querySelectorAll("[data-price]").forEach((el) => {
      el.textContent = formatPrice(el.getAttribute("data-price"));
    });
    document.querySelectorAll("[data-old-price]").forEach((el) => {
      const val = formatOldPrice(el.getAttribute("data-old-price"));
      el.textContent = val;
      el.style.display = val ? "" : "none";
    });

    // Payments
    const paymentsList = document.getElementById("paymentsList");
    if (paymentsList && Array.isArray(cfg.payments)) {
      paymentsList.innerHTML = "";
      cfg.payments.forEach((pay) => {
        const span = document.createElement("span");
        span.className = "pay-pill";
        span.textContent = currentLang === "en" ? pay.labelEn : pay.labelRu;
        paymentsList.appendChild(span);
      });
    }

    // Footer links
    const footerLinks = document.getElementById("footerLinks");
    if (footerLinks && cfg.links) {
      const items = [];
      if (cfg.links.telegramChannel) {
        items.push({ label: "Telegram", href: cfg.links.telegramChannel });
      }
      if (cfg.links.discord) {
        items.push({ label: "Discord", href: cfg.links.discord });
      }
      if (cfg.links.support) {
        items.push({
          label: currentLang === "en" ? "Support" : "Поддержка",
          href: cfg.links.support
        });
      }
      footerLinks.innerHTML = "";
      items.forEach((item) => {
        const a = document.createElement("a");
        a.className = "footer-link";
        a.href = item.href;
        a.target = "_blank";
        a.rel = "noopener noreferrer";
        a.textContent = item.label;
        footerLinks.appendChild(a);
      });
    }

    // Language button label
    const langBtn = document.getElementById("langToggle");
    if (langBtn) langBtn.textContent = currentLang.toUpperCase();
  }

  // ==================== MODAL ====================
  const modal = document.getElementById("infoModal");
  const modalBadge = document.getElementById("modalBadge");
  const modalTitle = document.getElementById("modalTitle");
  const modalText = document.getElementById("modalText");
  const modalActions = document.getElementById("modalActions");
  const modalClose = document.getElementById("modalClose");

  function openModal(type) {
    if (!modal) return;
    modalBadge.textContent = t("modal.soonBadge");
    if (type === "download") {
      modalTitle.textContent = t("modal.downloadTitle");
      modalText.textContent = t("modal.downloadText");
    } else {
      modalTitle.textContent = t("modal.botTitle");
      modalText.textContent = t("modal.botText");
    }

    modalActions.innerHTML = "";
    if (cfg.links && cfg.links.telegramChannel) {
      const tg = document.createElement("a");
      tg.className = "btn btn-primary";
      tg.href = cfg.links.telegramChannel;
      tg.target = "_blank";
      tg.rel = "noopener noreferrer";
      tg.textContent = t("modal.openChannel");
      modalActions.appendChild(tg);
    }
    const closeBtn = document.createElement("button");
    closeBtn.type = "button";
    closeBtn.className = "btn btn-ghost";
    closeBtn.textContent = t("modal.close");
    closeBtn.addEventListener("click", closeModal);
    modalActions.appendChild(closeBtn);

    modal.classList.add("is-open");
    modal.setAttribute("aria-hidden", "false");
  }

  function closeModal() {
    if (!modal) return;
    modal.classList.remove("is-open");
    modal.setAttribute("aria-hidden", "true");
  }

  if (modalClose) modalClose.addEventListener("click", closeModal);
  if (modal) {
    modal.addEventListener("click", (e) => {
      if (e.target === modal) closeModal();
    });
  }
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeModal();
  });

  // ==================== ACTION HANDLERS ====================
  function buildBotUrl(startParam) {
    const bot = cfg.links && cfg.links.telegramBot;
    if (!bot || !bot.ready || !bot.url) return null;
    if (!startParam) return bot.url;
    const sep = bot.url.includes("?") ? "&" : "?";
    return `${bot.url}${sep}start=${encodeURIComponent(startParam)}`;
  }

  function handleAction(action, event) {
    if (action === "download") {
      const dl = cfg.links && cfg.links.download;
      if (dl && dl.ready && dl.url) {
        window.open(dl.url, "_blank", "noopener,noreferrer");
      } else {
        if (event) event.preventDefault();
        openModal("download");
      }
      return;
    }

    if (action === "buy-pro30" || action === "buy-pro60") {
      const key = action === "buy-pro30" ? "pro30" : "pro60";
      const startParam = cfg.plans && cfg.plans[key] && cfg.plans[key].botStartParam;
      const url = buildBotUrl(startParam);
      if (url) {
        window.open(url, "_blank", "noopener,noreferrer");
      } else {
        if (event) event.preventDefault();
        openModal("bot");
      }
    }
  }

  document.querySelectorAll("[data-action]").forEach((el) => {
    const action = el.getAttribute("data-action");
    if (action === "buy-general") return; // scrolls to #pricing naturally
    el.addEventListener("click", (e) => handleAction(action, e));
  });

  // ==================== LANGUAGE SWITCH ====================
  const langToggle = document.getElementById("langToggle");
  if (langToggle) {
    langToggle.addEventListener("click", () => {
      currentLang = currentLang === "ru" ? "en" : "ru";
      localStorage.setItem("massive_lang", currentLang);
      applyConfigAndLanguage();
    });
  }

  // ==================== SHOWCASE TABS & SUBTLE TILT ====================
  const tabs = document.querySelectorAll(".showcase-tab");
  const imgs = document.querySelectorAll(".showcase-img");
  tabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      const target = tab.getAttribute("data-preview");
      tabs.forEach((b) => {
        const active = b === tab;
        b.classList.toggle("is-active", active);
        b.setAttribute("aria-selected", active ? "true" : "false");
      });
      imgs.forEach((img) => {
        img.classList.toggle("is-active", img.getAttribute("data-preview-img") === target);
      });
    });
  });

  const showcaseFrame = document.getElementById("showcaseFrame");
  if (showcaseFrame && window.matchMedia("(pointer: fine)").matches) {
    showcaseFrame.addEventListener("mousemove", (e) => {
      const rect = showcaseFrame.getBoundingClientRect();
      const nx = (e.clientX - rect.left) / rect.width - 0.5;
      const ny = (e.clientY - rect.top) / rect.height - 0.5;
      showcaseFrame.style.transform = `perspective(1200px) rotateX(${(-ny * 3.5).toFixed(2)}deg) rotateY(${(nx * 4.5).toFixed(2)}deg)`;
    });
    showcaseFrame.addEventListener("mouseleave", () => {
      showcaseFrame.style.transform = "perspective(1200px) rotateX(0deg) rotateY(0deg)";
    });
  }

  // ==================== CARD RADIAL SPOTLIGHT ====================
  if (window.matchMedia("(pointer: fine)").matches) {
    document.querySelectorAll(".card").forEach((card) => {
      card.addEventListener("mousemove", (e) => {
        const r = card.getBoundingClientRect();
        card.style.setProperty("--mx", `${e.clientX - r.left}px`);
        card.style.setProperty("--my", `${e.clientY - r.top}px`);
      });
    });
  }

  // ==================== NAVBAR SCROLL & MOBILE MENU ====================
  const navbar = document.getElementById("navbar");
  const burgerBtn = document.getElementById("burgerBtn");
  const mobileMenu = document.getElementById("mobileMenu");

  window.addEventListener(
    "scroll",
    () => {
      if (navbar) navbar.classList.toggle("is-scrolled", window.scrollY > 20);
    },
    { passive: true }
  );

  function closeMobileMenu() {
    if (!burgerBtn || !mobileMenu) return;
    burgerBtn.classList.remove("is-open");
    burgerBtn.setAttribute("aria-expanded", "false");
    mobileMenu.classList.remove("is-open");
    mobileMenu.setAttribute("aria-hidden", "true");
  }

  if (burgerBtn && mobileMenu) {
    burgerBtn.addEventListener("click", () => {
      const open = !mobileMenu.classList.contains("is-open");
      burgerBtn.classList.toggle("is-open", open);
      burgerBtn.setAttribute("aria-expanded", open ? "true" : "false");
      mobileMenu.classList.toggle("is-open", open);
      mobileMenu.setAttribute("aria-hidden", open ? "false" : "true");
    });

    mobileMenu.querySelectorAll("a, button").forEach((el) => {
      el.addEventListener("click", closeMobileMenu);
    });
  }

  // Active nav link highlight on scroll
  const navLinks = Array.from(document.querySelectorAll(".nav-link"));
  const sections = navLinks
    .map((link) => {
      const id = link.getAttribute("href");
      return id && id.startsWith("#") ? document.querySelector(id) : null;
    })
    .filter(Boolean);

  if ("IntersectionObserver" in window && sections.length) {
    const spy = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const id = `#${entry.target.id}`;
          navLinks.forEach((l) => l.classList.toggle("is-active", l.getAttribute("href") === id));
        });
      },
      { rootMargin: "-35% 0px -55% 0px" }
    );
    sections.forEach((sec) => spy.observe(sec));
  }

  // ==================== SCROLL REVEAL ====================
  const reveals = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    reveals.forEach((el) => io.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add("is-visible"));
  }

  // Init
  applyConfigAndLanguage();
})();
