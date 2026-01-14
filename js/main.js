document.addEventListener("DOMContentLoaded", () => {

  /* ========= 动态壁纸 ========= */
  const video = document.getElementById("bgVideo");
  if (video) {
    video.src = chrome.runtime.getURL("assets/sonoma.mp4");
    video.muted = true;
    video.loop = true;
    video.autoplay = true;
    video.play().catch(() => {});
  }

  /* ========= 搜索（Google / Bing）========= */
  const searchInput = document.getElementById("searchInput");
  const engineSelect = document.getElementById("engine");

  if (searchInput && engineSelect) {
    searchInput.addEventListener("keydown", (e) => {
      if (e.key === "Enter") {
        const q = searchInput.value.trim();
        if (!q) return;

        const engine = engineSelect.value;
        const url =
          engine === "google"
            ? `https://www.google.com/search?q=${encodeURIComponent(q)}`
            : `https://www.bing.com/search?q=${encodeURIComponent(q)}`;

        window.location.href = url;
      }
    });
  }

  /* ========= 卡片点击 ========= */
  document.querySelectorAll(".card[data-url]").forEach(card => {
    card.addEventListener("click", () => {
      window.location.href = card.dataset.url;
    });
  });

  /* ========= 打开 / 关闭设置 ========= */
  const openSettings = document.getElementById("openSettings");
  const settings = document.getElementById("settings");

  if (openSettings && settings) {
    openSettings.addEventListener("click", () => {
      settings.classList.toggle("show");
    });
  }

  /* ========= 本地存储（占位，确保权限生效） ========= */
  chrome.storage.local.get(["init"], res => {
    if (!res.init) {
      chrome.storage.local.set({ init: true });
    }
  });

});
