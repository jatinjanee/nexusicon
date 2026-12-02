const GAME_LOGOS = {
  "gta5-enhanced": `<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" aria-hidden="true"><polygon points="12 2 21 7 21 17 12 22 3 17 3 7"/><path d="M8 9l4 7 4-7"/></svg>`,
  "cod-mw4": `<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" aria-hidden="true"><circle cx="12" cy="12" r="8"/><path d="M12 2v4M12 18v4M2 12h4M18 12h4"/><circle cx="12" cy="12" r="2.2" fill="currentColor"/></svg>`,
  "gta6-preset": `<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" aria-hidden="true"><rect x="3" y="4" width="18" height="16" rx="3"/><path d="M8 8l3 8 3-8M17 8v8"/></svg>`,
  "cyberpunk-2077": `<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" aria-hidden="true"><path d="M4 7h16l-3 10H7L4 7z"/><path d="M9 12h6M12 7v10"/></svg>`,
  "rdr2": `<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" aria-hidden="true"><polygon points="12 2 14.9 8.6 22 9.3 16.6 14 18.2 21 12 17.3 5.8 21 7.4 14 2 9.3 9.1 8.6"/></svg>`,
  "apex-legends": `<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" aria-hidden="true"><polygon points="12 3 21 20 15.5 20 12 13 8.5 20 3 20"/></svg>`,
  gta6: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" aria-hidden="true"><rect x="3" y="4" width="18" height="16" rx="3"/><path d="M8 8l3 8 3-8M17 8v8"/></svg>`,
  witcher4: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" aria-hidden="true"><polygon points="12 2 19 8 16 21 8 21 5 8"/><path d="M9 10l3 4 3-4"/></svg>`,
  yotei: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M5 17L19 7"/></svg>`
};

const GAMES = [
  {
    id: "gta5-enhanced",
    title: "GTA 5 Enhanced",
    shortTag: "RAGE9 • DX12",
    category: "Crash Patches",
    platforms: ["PC", "Steam", "Epic", "Rockstar"],
    stockFps: 64,
    patchedFps: 91,
    gain: "+42% FPS",
    rig: "RTX 4070 Ti • 1440p RT Ultra"
  },
  {
    id: "cod-mw4",
    title: "Call of Duty: Modern Warfare 4",
    shortTag: "IW 10.0 • DX12",
    category: "Crash Patches",
    platforms: ["PC", "Steam"],
    stockFps: 132,
    patchedFps: 158,
    gain: "-94% Crashes",
    rig: "RTX 4080 • 1440p Extreme"
  },
  {
    id: "gta6-preset",
    title: "Grand Theft Auto VI",
    shortTag: "RAGE-NEXT • FG",
    category: "FPS Boosts",
    platforms: ["PC", "Rockstar"],
    stockFps: 55,
    patchedFps: 87,
    gain: "+58% FPS",
    rig: "3440×1440 Ultrawide Preset"
  },
  {
    id: "cyberpunk-2077",
    title: "Cyberpunk 2077: Phantom Liberty",
    shortTag: "REDENGINE 4 • PT",
    category: "Visual Overhauls",
    platforms: ["PC", "Steam", "Epic"],
    stockFps: 68,
    patchedFps: 82,
    gain: "+31% Clarity",
    rig: "RTX 4090 • 4K Path Tracing"
  },
  {
    id: "rdr2",
    title: "Red Dead Redemption 2",
    shortTag: "VULKAN 1.3",
    category: "FPS Boosts",
    platforms: ["PC", "Steam", "Epic", "Rockstar"],
    stockFps: 78,
    patchedFps: 98,
    gain: "+36% 1% Lows",
    rig: "RTX 4070 • 1440p Optimized"
  },
  {
    id: "apex-legends",
    title: "Apex Legends",
    shortTag: "SOURCE • DX12",
    category: "FPS Boosts",
    platforms: ["PC", "Steam", "Epic"],
    stockFps: 174,
    patchedFps: 228,
    gain: "-41% Latency",
    rig: "1440p 240Hz Competitive"
  }
];

const SUPPORTED_LOGOS = [
  { key: "gta5-enhanced", name: "GTA 5 Enhanced", tag: "RAGE9 DX12" },
  { key: "cod-mw4", name: "Modern Warfare 4", tag: "IW 10.0" },
  { key: "gta6", name: "Grand Theft Auto VI", tag: "NEXT-GEN" },
  { key: "cyberpunk-2077", name: "Cyberpunk 2077", tag: "PATH TRACING" },
  { key: "rdr2", name: "Red Dead Redemption 2", tag: "VULKAN 1.3" },
  { key: "apex-legends", name: "Apex Legends", tag: "DX12 FLIP" },
  { key: "witcher4", name: "The Witcher 4", tag: "UE5 QUEUED" },
  { key: "yotei", name: "Ghost of Yōtei", tag: "ULTRAWIDE" }
];

const YOUTUBE_SONG_ID = "t9dWF8jQRog";

const DOWNLOAD_ICON = `
  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" aria-hidden="true">
    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
    <polyline points="7 10 12 15 17 10"/>
    <line x1="12" y1="15" x2="12" y2="3"/>
  </svg>
`;

const state = {
  search: "",
  platform: "ALL",
  category: "all",
  downloadedIds: new Set(),
  notifiedIds: new Set(),
  discordConnected: false,
  ytSubscribed: false,
  activeModalGameId: null,
  activeBenchId: "gta5-enhanced",
  songPlaying: false
};

const bgVideo = document.getElementById("bgVideo");
const fixesGrid = document.getElementById("fixesGrid");
const logosStrip = document.getElementById("logosStrip");
const emptyState = document.getElementById("emptyState");
const searchInput = document.getElementById("searchInput");
const clearSearchBtn = document.getElementById("clearSearchBtn");
const toastEl = document.getElementById("toast");
const scrollProgressBar = document.getElementById("scrollProgressBar");

const downloadModalBackdrop = document.getElementById("downloadModalBackdrop");
const closeDownloadModalBtn = document.getElementById("closeDownloadModalBtn");
const cancelModalBtn = document.getElementById("cancelModalBtn");
const modalDownloadBtn = document.getElementById("modalDownloadBtn");

const soundToggleBtn = document.getElementById("soundToggleBtn");
const soundBtnText = document.getElementById("soundBtnText");
const discordLoginBtn = document.getElementById("discordLoginBtn");
const discordBtnText = document.getElementById("discordBtnText");
const youtubeSubBtn = document.getElementById("youtubeSubBtn");
const ytBtnText = document.getElementById("ytBtnText");

const inlineRequestForm = document.getElementById("inlineRequestForm");
const inlineRequestInput = document.getElementById("inlineRequestInput");
const benchTabsEl = document.getElementById("benchTabs");

let toastTimer = null;
let ytPlayer = null;
let ytReady = false;
let userInteracted = false;
let songMidStart = null;
let hasSeekedMid = false;
let syncInterval = null;
let revealObserver = null;

function showToast(msg) {
  toastEl.textContent = msg;
  toastEl.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toastEl.classList.remove("show"), 2600);
}

// Keep background video smoothly looping before audio starts
if (bgVideo) {
  bgVideo.play().catch(() => {});
}

// Scroll Progress Bar under floating navbar
function updateScrollProgress() {
  if (!scrollProgressBar) return;
  const scrollTop = window.scrollY || document.documentElement.scrollTop;
  const docHeight = document.documentElement.scrollHeight - window.innerHeight;
  const progress = docHeight > 0 ? Math.min(100, Math.max(0, (scrollTop / docHeight) * 100)) : 0;
  scrollProgressBar.style.width = `${progress.toFixed(1)}%`;
}

let scrollTicking = false;
window.addEventListener(
  "scroll",
  () => {
    if (!scrollTicking) {
      window.requestAnimationFrame(() => {
        updateScrollProgress();
        scrollTicking = false;
      });
      scrollTicking = true;
    }
  },
  { passive: true }
);

// Scroll-Reveal IntersectionObserver
function initRevealObserver() {
  if (revealObserver) revealObserver.disconnect();

  revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.08, rootMargin: "0px 0px -30px 0px" }
  );

  document.querySelectorAll(".reveal-on-scroll").forEach((el) => {
    if (!el.classList.contains("is-visible")) {
      revealObserver.observe(el);
    }
  });
}

function resolveMidStart() {
  if (songMidStart !== null) return songMidStart;
  const dur = ytPlayer && typeof ytPlayer.getDuration === "function" ? ytPlayer.getDuration() : 0;
  if (dur > 0) {
    songMidStart = Math.floor(dur / 2);
    return songMidStart;
  }
  return 90;
}

function syncVideoToSong() {
  if (!bgVideo || !ytPlayer || !ytReady) return;
  if (ytPlayer.getPlayerState() !== YT.PlayerState.PLAYING) return;

  const mid = resolveMidStart();
  const currentSongTime = ytPlayer.getCurrentTime();
  const editDuration = bgVideo.duration && Number.isFinite(bgVideo.duration) ? bgVideo.duration : 16.03;
  const elapsed = Math.max(0, currentSongTime - mid);
  const targetVideoTime = elapsed % editDuration;

  if (Math.abs(bgVideo.currentTime - targetVideoTime) > 0.35) {
    bgVideo.currentTime = targetVideoTime;
  }
  if (bgVideo.paused) {
    bgVideo.play().catch(() => {});
  }
}

function startSyncLoop() {
  clearInterval(syncInterval);
  syncInterval = setInterval(syncVideoToSong, 400);
}

function stopSyncLoop() {
  clearInterval(syncInterval);
  syncInterval = null;
}

// Background YouTube Song (https://youtu.be/t9dWF8jQRog) starting from midpoint
function updateSoundUI(playing) {
  state.songPlaying = playing;
  soundToggleBtn.classList.toggle("playing", playing);
  soundBtnText.textContent = playing ? "Song On" : "Play Song";
}

function startBackgroundSong() {
  if (!ytReady || !ytPlayer) return;
  try {
    const mid = resolveMidStart();
    hasSeekedMid = true;
    ytPlayer.unMute();
    ytPlayer.setVolume(70);
    ytPlayer.seekTo(mid, true);
    ytPlayer.playVideo();
    if (bgVideo) {
      bgVideo.currentTime = 0;
      bgVideo.play().catch(() => {});
    }
    updateSoundUI(true);
    startSyncLoop();
  } catch {
    // Browser autoplay policy may wait for click
  }
}

window.onYouTubeIframeAPIReady = function () {
  ytPlayer = new YT.Player("ytAudioPlayer", {
    height: "1",
    width: "1",
    videoId: YOUTUBE_SONG_ID,
    playerVars: {
      autoplay: 0,
      loop: 1,
      playlist: YOUTUBE_SONG_ID,
      controls: 0,
      disablekb: 1,
      playsinline: 1,
      origin: window.location.origin
    },
    events: {
      onReady: () => {
        ytReady = true;
        resolveMidStart();
        if (userInteracted) {
          startBackgroundSong();
        }
      },
      onStateChange: (ev) => {
        if (ev.data === YT.PlayerState.PLAYING) {
          if (!hasSeekedMid) {
            const mid = resolveMidStart();
            hasSeekedMid = true;
            ytPlayer.seekTo(mid, true);
            if (bgVideo) {
              bgVideo.currentTime = 0;
              bgVideo.play().catch(() => {});
            }
          }
          updateSoundUI(true);
          syncVideoToSong();
          startSyncLoop();
        } else if (ev.data === YT.PlayerState.PAUSED) {
          updateSoundUI(false);
          stopSyncLoop();
        } else if (ev.data === YT.PlayerState.ENDED) {
          const mid = resolveMidStart();
          ytPlayer.seekTo(mid, true);
          ytPlayer.playVideo();
          if (bgVideo) {
            bgVideo.currentTime = 0;
            bgVideo.play().catch(() => {});
          }
        }
      }
    }
  });
};

(function loadYouTubeAPI() {
  const tag = document.createElement("script");
  tag.src = "https://www.youtube.com/iframe_api";
  document.head.appendChild(tag);
})();

document.addEventListener(
  "pointerdown",
  () => {
    userInteracted = true;
    if (!state.songPlaying) {
      startBackgroundSong();
    }
  },
  { once: true }
);

soundToggleBtn.addEventListener("click", (e) => {
  e.stopPropagation();
  userInteracted = true;
  if (!ytReady || !ytPlayer) {
    showToast("Loading background song...");
    return;
  }
  if (state.songPlaying) {
    ytPlayer.pauseVideo();
    updateSoundUI(false);
  } else {
    startBackgroundSong();
  }
});

function getFilteredGames() {
  const q = state.search.trim().toLowerCase();
  return GAMES.filter((g) => {
    const matchesCategory = state.category === "all" || g.category === state.category;
    const matchesPlatform = state.platform === "ALL" || g.platforms.includes(state.platform);
    const matchesQuery = !q || g.title.toLowerCase().includes(q);
    return matchesCategory && matchesPlatform && matchesQuery;
  });
}

function renderCards(immediateReveal = false) {
  const list = getFilteredGames();

  if (list.length === 0) {
    fixesGrid.innerHTML = "";
    emptyState.hidden = false;
    return;
  }

  emptyState.hidden = true;
  fixesGrid.innerHTML = list
    .map((g, idx) => {
      const isDownloaded = state.downloadedIds.has(g.id);
      const logoSvg = GAME_LOGOS[g.id] || "";
      return `
        <article class="fix-card reveal-on-scroll ${immediateReveal ? "is-visible" : ""}" style="--stagger: ${idx};">
          <div class="game-logo-badge" aria-hidden="true">${logoSvg}</div>
          <h2 class="card-title">${g.title}</h2>
          <button
            class="btn-download ${isDownloaded ? "downloaded" : ""}"
            data-download-id="${g.id}"
          >
            ${DOWNLOAD_ICON}
            <span>${isDownloaded ? "Downloaded" : "Download"}</span>
          </button>
        </article>
      `;
    })
    .join("");

  if (!immediateReveal) {
    initRevealObserver();
  }
}

function renderLogoStrip() {
  if (!logosStrip) return;
  logosStrip.innerHTML = SUPPORTED_LOGOS.map(
    (item) => `
      <div class="logo-tile">
        <span class="logo-tile-icon" aria-hidden="true">${GAME_LOGOS[item.key] || ""}</span>
        <div class="logo-tile-meta">
          <span class="logo-tile-name">${item.name}</span>
          <span class="logo-tile-tag">${item.tag}</span>
        </div>
      </div>
    `
  ).join("");

  document.querySelectorAll(".upcoming-game-logo[data-logo]").forEach((el) => {
    el.innerHTML = GAME_LOGOS[el.dataset.logo] || "";
  });
}

function renderBenchmarks() {
  if (!benchTabsEl) return;
  benchTabsEl.innerHTML = GAMES.map(
    (g) =>
      `<button class="bench-tab ${g.id === state.activeBenchId ? "active" : ""}" data-bench-id="${g.id}">${g.title}</button>`
  ).join("");

  const active = GAMES.find((g) => g.id === state.activeBenchId) || GAMES[0];
  const scaleMax = Math.max(active.patchedFps * 1.12, 120);
  document.getElementById("benchStockFps").textContent = `${active.stockFps} FPS`;
  document.getElementById("benchPatchedFps").textContent = `${active.patchedFps} FPS`;
  document.getElementById("benchGainVal").textContent = active.gain;
  document.getElementById("benchRigNote").textContent = active.rig;
  document.getElementById("benchStockBar").style.width = `${Math.round((active.stockFps / scaleMax) * 100)}%`;
  document.getElementById("benchPatchedBar").style.width = `${Math.round((active.patchedFps / scaleMax) * 100)}%`;
}

function triggerDownload(gameId) {
  const game = GAMES.find((g) => g.id === gameId);
  if (!game) return;
  state.downloadedIds.add(gameId);
  renderCards(true);
  showToast(`${game.title} — Download started`);
}

function closeDownloadModal() {
  downloadModalBackdrop.classList.remove("open");
  downloadModalBackdrop.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
}

searchInput.addEventListener("input", (e) => {
  state.search = e.target.value;
  clearSearchBtn.hidden = state.search.length === 0;
  renderCards(true);
});

clearSearchBtn.addEventListener("click", () => {
  state.search = "";
  searchInput.value = "";
  clearSearchBtn.hidden = true;
  renderCards(true);
  searchInput.focus();
});

document.querySelectorAll(".pill").forEach((pill) => {
  pill.addEventListener("click", () => {
    document.querySelectorAll(".pill").forEach((b) => b.classList.remove("active"));
    pill.classList.add("active");
    state.platform = pill.dataset.platform;
    renderCards(true);
  });
});

document.querySelectorAll(".nav-filter-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".nav-filter-btn").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    state.category = btn.dataset.category;
    renderCards(true);
  });
});

document.getElementById("resetAllFiltersBtn").addEventListener("click", () => {
  state.search = "";
  state.platform = "ALL";
  state.category = "all";
  searchInput.value = "";
  clearSearchBtn.hidden = true;
  document.querySelectorAll(".pill").forEach((b) => b.classList.toggle("active", b.dataset.platform === "ALL"));
  document.querySelectorAll(".nav-filter-btn").forEach((b) => b.classList.toggle("active", b.dataset.category === "all"));
  renderCards(true);
});

document.addEventListener("click", (e) => {
  const dlBtn = e.target.closest("[data-download-id]");
  if (dlBtn) {
    const id = dlBtn.dataset.downloadId;
    dlBtn.disabled = true;
    dlBtn.querySelector("span").textContent = "Downloading...";
    setTimeout(() => {
      triggerDownload(id);
    }, 300);
    return;
  }

  const notifyBtn = e.target.closest("[data-upcoming-id]");
  if (notifyBtn) {
    const id = notifyBtn.dataset.upcomingId;
    const isQueued = state.notifiedIds.has(id);
    if (isQueued) {
      state.notifiedIds.delete(id);
      notifyBtn.classList.remove("queued");
      notifyBtn.querySelector("span").textContent = "Notify Me";
      showToast("Notification removed");
    } else {
      state.notifiedIds.add(id);
      notifyBtn.classList.add("queued");
      notifyBtn.querySelector("span").textContent = "Queued ✓";
      showToast("Release alert queued");
    }
    return;
  }

  const benchTab = e.target.closest("[data-bench-id]");
  if (benchTab) {
    state.activeBenchId = benchTab.dataset.benchId;
    renderBenchmarks();
    return;
  }

  const faqTrigger = e.target.closest(".faq-trigger");
  if (faqTrigger) {
    const item = faqTrigger.closest(".faq-item");
    const isOpen = item.classList.toggle("open");
    faqTrigger.setAttribute("aria-expanded", String(isOpen));
  }
});

inlineRequestForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const value = inlineRequestInput.value.trim();
  if (!value) return;
  inlineRequestInput.value = "";
  showToast(`Fix request queued: ${value}`);
});

discordLoginBtn.addEventListener("click", () => {
  state.discordConnected = !state.discordConnected;
  discordBtnText.textContent = state.discordConnected ? "Discord Connected" : "Login with Discord";
  showToast(state.discordConnected ? "Discord preview session connected" : "Discord preview disconnected");
});

youtubeSubBtn.addEventListener("click", () => {
  state.ytSubscribed = !state.ytSubscribed;
  ytBtnText.textContent = state.ytSubscribed ? "Subscribed ✓" : "Subscribe to YT";
  showToast(state.ytSubscribed ? "Subscribed to NEXUS ICON YouTube" : "Subscription toggled off");
});

closeDownloadModalBtn.addEventListener("click", closeDownloadModal);
cancelModalBtn.addEventListener("click", closeDownloadModal);
downloadModalBackdrop.addEventListener("click", (e) => {
  if (e.target === downloadModalBackdrop) closeDownloadModal();
});
modalDownloadBtn.addEventListener("click", () => {
  if (state.activeModalGameId) triggerDownload(state.activeModalGameId);
  closeDownloadModal();
});

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") closeDownloadModal();
});

renderCards(false);
renderLogoStrip();
renderBenchmarks();
initRevealObserver();
updateScrollProgress();
