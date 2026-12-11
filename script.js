// URLを設定すると対応カードがクリック可能になります。空欄のままなら安全に無効です。
const portfolioLinks = {
  portfolio: "",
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
