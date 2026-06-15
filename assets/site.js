(function () {
  var html = document.documentElement;
  var header = document.querySelector(".site-header");
  var menuToggle = document.querySelector(".menu-toggle");
  var langButtons = Array.prototype.slice.call(document.querySelectorAll("[data-lang-target]"));
  var mobileLinks = Array.prototype.slice.call(document.querySelectorAll(".mobile-nav a"));
  var pendingSocial = Array.prototype.slice.call(document.querySelectorAll(".social-pending"));

  var copy = {
    "zh-CN": {
      title: "LHR ROBOT 乐晖机器人 | 智能商业场景机器人",
      description: "乐晖机器人面向线下商业、文旅娱乐、智能零售和公共服务场景，提供机器人终端、AI 交互、场景运营系统与 IP 内容商业化解决方案。"
    },
    en: {
      title: "LHR ROBOT | Commercial Scenario Robots",
      description: "Lehui Robot provides robot terminals, AI interaction, scenario operation systems and IP commercialization for offline commerce, tourism, entertainment, smart retail and public services."
    }
  };

  function setLanguage(lang, shouldStore) {
    var safeLang = lang === "en" ? "en" : "zh-CN";
    html.setAttribute("lang", safeLang);
    langButtons.forEach(function (button) {
      button.setAttribute("aria-pressed", String(button.getAttribute("data-lang-target") === safeLang));
    });
    document.title = copy[safeLang].title;
    var meta = document.querySelector('meta[name="description"]');
    if (meta) meta.setAttribute("content", copy[safeLang].description);
    if (shouldStore) {
      try {
        window.localStorage.setItem("lhr-language", safeLang);
      } catch (error) {}
    }
  }

  function closeMenu() {
    if (!header || !menuToggle) return;
    header.setAttribute("data-menu-open", "false");
    menuToggle.setAttribute("aria-expanded", "false");
  }

  var params = new URLSearchParams(window.location.search);
  var requested = params.get("lang");
  var saved = null;
  try {
    saved = window.localStorage.getItem("lhr-language");
  } catch (error) {}

  setLanguage(requested === "en" || requested === "zh-CN" ? requested : saved || "zh-CN", false);

  langButtons.forEach(function (button) {
    button.addEventListener("click", function () {
      setLanguage(button.getAttribute("data-lang-target"), true);
      closeMenu();
    });
  });

  if (menuToggle && header) {
    menuToggle.addEventListener("click", function () {
      var open = header.getAttribute("data-menu-open") === "true";
      header.setAttribute("data-menu-open", String(!open));
      menuToggle.setAttribute("aria-expanded", String(!open));
    });
  }

  mobileLinks.forEach(function (link) {
    link.addEventListener("click", closeMenu);
  });

  pendingSocial.forEach(function (link) {
    link.addEventListener("click", function (event) {
      event.preventDefault();
    });
  });

  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape") closeMenu();
  });
})();
