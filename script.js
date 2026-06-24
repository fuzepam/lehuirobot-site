const page = document.body.dataset.page || "home";

const labels = {
  home: ["首页", "Home"],
  products: ["产品矩阵", "Robots"],
  scenarios: ["商业场景", "Scenarios"],
  about: ["关于乐晖", "About"],
};

const header = document.querySelector("#site-header");
const footer = document.querySelector("#site-footer");

function bilingual(zh, en, block = false) {
  return `<span class="lang lang-zh${block ? " block" : ""}">${zh}</span><span class="lang lang-en${block ? " block" : ""}">${en}</span>`;
}

function navLink(key, href) {
  const [zh, en] = labels[key];
  const current = page === key ? ' aria-current="page"' : "";
  return `<a href="${href}"${current}>${bilingual(zh, en)}</a>`;
}

header.innerHTML = `
  <header class="site-header" data-header>
    <div class="nav-shell">
      <a class="brand" href="index.html" aria-label="Lehui Robot">
        <img src="assets/images/lehui-logo.png" alt="LHR">
      </a>
      <nav class="desktop-nav" aria-label="Primary navigation">
        ${navLink("home", "index.html")}
        ${navLink("products", "products.html")}
        ${navLink("scenarios", "scenarios.html")}
        ${navLink("about", "about.html")}
      </nav>
      <div class="nav-actions">
        <button class="language-switch" type="button" data-language aria-label="Switch language">
          <span data-language-label>EN</span>
        </button>
        <a class="nav-contact" href="mailto:baoying.hou@lehuirobot.com">
          ${bilingual("商务合作", "Work with us")}
        </a>
        <button class="menu-button" type="button" aria-label="Menu" aria-expanded="false" aria-controls="mobile-nav" data-menu>
          <span></span>
        </button>
      </div>
    </div>
  </header>
  <nav class="mobile-nav" id="mobile-nav" aria-label="Mobile navigation" data-mobile-nav>
    ${navLink("home", "index.html")}
    ${navLink("products", "products.html")}
    ${navLink("scenarios", "scenarios.html")}
    ${navLink("about", "about.html")}
    <a href="mailto:baoying.hou@lehuirobot.com">${bilingual("商务合作", "Work with us")}</a>
  </nav>
`;

footer.innerHTML = `
  <footer class="site-footer">
    <div class="container">
      <div class="footer-grid">
        <div class="footer-brand">
          <img src="assets/images/lehui-logo.png" alt="LHR">
          <p>
            ${bilingual(
              "聚焦物理场景服务的智能机器人解决方案。机器人 × AI × IP 内容 × 场景运营。",
              "Intelligent robot solutions for real-world service scenarios. Robotics × AI × IP content × scene operations."
            )}
          </p>
        </div>
        <div class="footer-column">
          <h3>Explore</h3>
          <a href="products.html">${bilingual("产品矩阵", "Robot portfolio")}</a>
          <a href="scenarios.html">${bilingual("商业场景", "Commercial scenarios")}</a>
          <a href="about.html">${bilingual("关于乐晖", "About Lehui")}</a>
        </div>
        <div class="footer-column">
          <h3>Contact</h3>
          <a href="tel:+8613911517918">+86 139 1151 7918</a>
          <a href="mailto:baoying.hou@lehuirobot.com">baoying.hou@lehuirobot.com</a>
          <p>${bilingual("中国 · 杭州", "Hangzhou, China")}</p>
        </div>
      </div>
      <div class="footer-bottom">
        <span>© 2026 Hangzhou Lehui Robot Co., Ltd.</span>
        <span>Robots for the physical world.</span>
      </div>
    </div>
  </footer>
`;

const root = document.documentElement;
const savedLanguage = localStorage.getItem("lehui-language");
root.dataset.lang = savedLanguage === "en" ? "en" : "zh";

function updateLanguageLabel() {
  const current = root.dataset.lang;
  document.querySelectorAll("[data-language-label]").forEach((el) => {
    el.textContent = current === "zh" ? "EN" : "中文";
  });
  document.documentElement.lang = current === "zh" ? "zh-CN" : "en";
}

updateLanguageLabel();

document.querySelectorAll("[data-language]").forEach((button) => {
  button.addEventListener("click", () => {
    root.dataset.lang = root.dataset.lang === "zh" ? "en" : "zh";
    localStorage.setItem("lehui-language", root.dataset.lang);
    updateLanguageLabel();
  });
});

const headerElement = document.querySelector("[data-header]");
const menuButton = document.querySelector("[data-menu]");
const mobileNav = document.querySelector("[data-mobile-nav]");

function updateHeader() {
  headerElement.classList.toggle("scrolled", window.scrollY > 20);
}

updateHeader();
window.addEventListener("scroll", updateHeader, { passive: true });

menuButton.addEventListener("click", () => {
  const next = menuButton.getAttribute("aria-expanded") !== "true";
  menuButton.setAttribute("aria-expanded", String(next));
  mobileNav.classList.toggle("visible", next);
  headerElement.classList.toggle("menu-visible", next);
  document.body.classList.toggle("menu-open", next);
});

mobileNav.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    menuButton.setAttribute("aria-expanded", "false");
    mobileNav.classList.remove("visible");
    headerElement.classList.remove("menu-visible");
    document.body.classList.remove("menu-open");
  });
});

const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

if (reduceMotion) {
  document.querySelectorAll("video").forEach((video) => video.pause());
  document.querySelectorAll(".reveal").forEach((el) => el.classList.add("visible"));
} else {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );

  document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));
}

document.querySelectorAll("video[autoplay]").forEach((video) => {
  video.play().catch(() => {
    video.controls = true;
  });
});
