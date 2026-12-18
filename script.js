// URLを設定すると対応カードがクリック可能になります。空欄のままなら安全に無効です。
const portfolioLinks = {
  portfolio: "",
  koharu: "https://vga01-wi250042-ai.github.io/koharunosato/",
  cafe: "",
  parfait: "",
  profileMovie: "https://youtu.be/rMOOyBq5zFg?si=93wiwicKtDhtQK9y",
};

const frameShell = document.querySelector(".frame-shell");
const designFrame = document.querySelector(".design-frame");

function sizeFrame() {
  if (window.innerWidth <= 767) {
    frameShell.style.width = "100%";
    frameShell.style.height = "auto";
    designFrame.style.transform = "none";
    return;
  }

  const scale = Math.min(0.9, window.innerWidth / 1674);
  frameShell.style.width = `${1674 * scale}px`;
  frameShell.style.height = `${6413 * scale}px`;
  designFrame.style.transform = `scale(${scale})`;
}

sizeFrame();
window.addEventListener("resize", sizeFrame, { passive: true });

const skillDescriptions = {
  Photoshop: "写真加工・画像編集",
  Illustrator: "グラフィック・イラスト制作",
  Figma: "Webサイト・UIデザイン",
  "Premiere Pro": "動画編集・映像制作",
  "After Effects": "映像演出・モーショングラフィックス",
  "Visual Studio Code": "HTML・CSS・JavaScriptでのWeb実装",
};
const skillLevels = {
  Photoshop: 3,
  Illustrator: 2,
  Figma: 4,
  "Premiere Pro": 3,
  "After Effects": 2,
  "Visual Studio Code": 2,
};

document.querySelectorAll("[data-link]").forEach((element) => {
  const url = portfolioLinks[element.dataset.link];
  if (url) {
    element.href = url;
    element.target = "_blank";
    element.rel = "noopener noreferrer";
    element.classList.remove("is-disabled");
  } else {
    element.removeAttribute("href");
    element.setAttribute("aria-disabled", "true");
    element.classList.add("is-disabled");
    if (element.matches("a")) element.setAttribute("tabindex", "-1");
  }
});

const detail = document.querySelector(".skill-detail");
const detailTitle = document.querySelector("#skill-detail-title");
const detailDescription = document.querySelector(".skill-detail__description");
const detailIcon = document.querySelector(".skill-detail__icon");
const detailLevel = document.querySelector(".skill-detail__value");
const detailStars = document.querySelector(".skill-detail__stars");

function closeSkillDetail() {
  detail.hidden = true;
  document.querySelectorAll(".skill").forEach((item) => item.setAttribute("aria-expanded", "false"));
}

document.querySelectorAll(".skill").forEach((button) => {
  button.addEventListener("click", () => {
    const alreadyOpen = button.getAttribute("aria-expanded") === "true";
    document.querySelectorAll(".skill").forEach((item) => item.setAttribute("aria-expanded", "false"));
    if (alreadyOpen) {
      closeSkillDetail();
      return;
    }
    button.setAttribute("aria-expanded", "true");
    const name = button.dataset.skill;
    const level = skillLevels[name];
    detailTitle.textContent = name;
    detailDescription.textContent = skillDescriptions[name];
    detailIcon.src = button.querySelector("img").src;
    detailLevel.textContent = level ? `レベル ${level} / 5` : "レベル未設定";
    detailStars.textContent = `${"★".repeat(level ?? 0)}${"☆".repeat(5 - (level ?? 0))}`;
    detail.hidden = false;
  });
});

document.querySelector(".skill-detail__close").addEventListener("click", closeSkillDetail);

// 一度表示した項目は、そのまま表示しておきます。
const motionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");

if ("IntersectionObserver" in window && !motionPreference.matches) {
  const revealItems = document.querySelectorAll(
    ".about, .skills, .works__heading, .collection-title, .work-card, .coming-soon"
  );
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("is-visible");
      observer.unobserve(entry.target);
    });
  }, { rootMargin: "0px 0px -5% 0px", threshold: 0 });

  revealItems.forEach((item) => {
    item.classList.add("will-reveal");
    revealObserver.observe(item);
    item.addEventListener("focusin", () => {
      item.classList.add("is-visible");
      revealObserver.unobserve(item);
    }, { once: true });
  });
}

// 固定メニューの開閉とキーボード操作
const portfolioNav = document.querySelector(".portfolio-nav");
const navToggle = portfolioNav.querySelector(".portfolio-nav__toggle");
const navLinks = portfolioNav.querySelector(".portfolio-nav__links");

function setNavigationOpen(isOpen) {
  navToggle.setAttribute("aria-expanded", String(isOpen));
  navLinks.hidden = !isOpen;
}

navToggle.addEventListener("click", () => {
  setNavigationOpen(navToggle.getAttribute("aria-expanded") !== "true");
});

document.addEventListener("click", (event) => {
  if (!portfolioNav.contains(event.target)) setNavigationOpen(false);
});

navLinks.addEventListener("click", (event) => {
  if (event.target.closest("a")) setNavigationOpen(false);
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && !navLinks.hidden) {
    setNavigationOpen(false);
    navToggle.focus();
  }
});








