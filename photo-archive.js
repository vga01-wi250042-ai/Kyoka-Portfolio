(() => {
  const categories = [
    { name: "COUNTRY", photos: [[3460, "夕暮れの富士山"], [3461, "神社の風景"], [4939799, "彼岸花の風景"], [4939797, "夕焼けの空"], [4939793, "海辺の景色"], [4939792, "海岸沿いの景色"], [4939796, "食事の写真"]] },
    { name: "PETS", cover: 3471, photos: [[3429, "わんちゃん"], [4939786, "わんちゃん"], [4939785, "わんちゃん"], [4939788, "わんちゃん"], [4939790, "わんちゃん"], [4939794, "わんちゃん"]] },
    { name: "TRAVEL", photos: [[3463, "夜の水辺の街並み"], [3465, "トイビル・トロリーパーク"], [3464, "トイ・ストーリーの風景"], [3447, "ハリーポッターのお城"], [3454, "ハリーポッターの図書館"], [3457, "空飛ぶ車"], [4939791, "旅行の写真"]] },
    { name: "FOOD", cover: 3475, photos: [[3416, "ラーメン"], [3427, "食事"], [4939800, "食事"]] },
    { name: "MY HISTORY", cover: 3474, photos: [[3430, "思い出の写真"], [3432, "友達との写真"], [3442, "ハリーポッターでの写真"], [3474, "自撮り"], [3479, "自撮り"], [3484, "自撮り"], [4923433, "着物での写真"], [4939789, "友達との写真"], [4939787, "景色と一緒に"], [4923428, "友達との写真"], ["history-video", "思い出の動画", "video"]] },
  ];
  const section = document.querySelector(".photo-archive");
  if (!section) return;
  const categoryList = section.querySelector(".archive-categories");
  const viewer = section.querySelector(".archive-viewer");
  const photo = section.querySelector(".archive-viewer__photo img");
  const video = section.querySelector(".archive-viewer__photo video");
  const categoryLabel = section.querySelector(".archive-viewer__category");
  const progress = section.querySelector(".archive-progress");
  const count = section.querySelector(".archive-controls__count");
  const previous = section.querySelector("[data-archive-prev]");
  const next = section.querySelector("[data-archive-next]");
  const source = (id) => `images/photo-archive/${id}.jpg`;
  let categoryIndex = 0;
  let photoIndex = 0;

  const buttons = categories.map((category, index) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "archive-category";
    button.setAttribute("aria-pressed", "false");
    button.setAttribute("aria-controls", "archive-viewer");
    const ring = document.createElement("span");
    ring.className = "archive-category__ring";
    const image = document.createElement("img");
    image.src = source(category.cover ?? category.photos[0][0]);
    image.alt = "";
    image.loading = "lazy";
    ring.append(image);
    const label = document.createElement("span");
    label.textContent = category.name;
    button.append(ring, label);
    button.addEventListener("click", () => {
      categoryIndex = index;
      photoIndex = 0;
      render();
    });
    categoryList.append(button);
    return button;
  });

  function render() {
    const category = categories[categoryIndex];
    const [id, label, type] = category.photos[photoIndex];
    buttons.forEach((button, index) => button.setAttribute("aria-pressed", String(index === categoryIndex)));
    video.pause();
    if (type === "video") {
      photo.hidden = true;
      video.hidden = false;
      video.src = "videos/my-history.mp4";
    } else {
      video.hidden = true;
      video.removeAttribute("src");
      video.load();
      photo.hidden = false;
      photo.src = source(id);
      photo.alt = label;
    }
    categoryLabel.textContent = category.name;
    count.textContent = `${String(photoIndex + 1).padStart(2, "0")} / ${String(category.photos.length).padStart(2, "0")}`;
    previous.disabled = photoIndex === 0;
    next.disabled = photoIndex === category.photos.length - 1;
    progress.replaceChildren(...category.photos.map((_, index) => {
      const segment = document.createElement("span");
      if (index === photoIndex) segment.className = "is-current";
      return segment;
    }));
  }

  function move(direction) {
    const target = photoIndex + direction;
    if (target < 0 || target >= categories[categoryIndex].photos.length) return;
    photoIndex = target;
    render();
  }
  previous.addEventListener("click", () => move(-1));
  next.addEventListener("click", () => move(1));
  viewer.addEventListener("keydown", (event) => {
    if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
      event.preventDefault();
      move(event.key === "ArrowLeft" ? -1 : 1);
    }
  });
  render();

  // 既存の画面サイズ調整の後で、追加したセクションを含む高さに合わせます。
  function sizeArchiveFrame() {
    const shell = document.querySelector(".frame-shell");
    const frame = document.querySelector(".design-frame");
    if (window.innerWidth <= 767) return;
    const scale = Math.min(0.9, window.innerWidth / 1674);
    shell.style.height = `${frame.offsetHeight * scale}px`;
  }
  sizeArchiveFrame();
  if (typeof scrollSections !== "undefined") scrollSections.push(section);
  window.addEventListener("resize", sizeArchiveFrame, { passive: true });

})();









