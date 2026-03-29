const OVERLAY_ID = "pit-is-good-overlay";
const STICKER_STYLE_ID = "pit-is-good-sticker-style";

const CELEBRITIES = [
  "Taylor Swift",
  "Beyoncé",
  "Rihanna",
  "Ariana Grande",
  "Lady Gaga",
  "Dua Lipa",
  "Billie Eilish",
  "Zendaya",
  "Tom Holland",
  "Dwayne Johnson",
  "Keanu Reeves",
  "Scarlett Johansson",
  "Chris Hemsworth",
  "Robert Downey Jr.",
  "Leonardo DiCaprio",
  "Brad Pitt",
  "Angelina Jolie",
  "Will Smith",
  "Emma Stone",
  "Jennifer Lawrence",
  "Margot Robbie",
  "Ryan Gosling",
  "Pedro Pascal",
  "Selena Gomez",
  "Kylie Jenner"
];

let chosenCelebrity = null;

function pickRandom(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}

function getChosenCelebrity() {
  if (chosenCelebrity) return chosenCelebrity;
  chosenCelebrity = pickRandom(CELEBRITIES);
  return chosenCelebrity;
}

function isVisible(el) {
  const rect = el.getBoundingClientRect();
  return rect.width > 50 && rect.height > 50 && rect.bottom > 0 && rect.right > 0;
}

function pickBestVideo() {
  const vids = Array.from(document.querySelectorAll("video"));
  const visible = vids.filter((v) => isVisible(v));
  if (visible.length === 0) return null;

  visible.sort((a, b) => {
    const ra = a.getBoundingClientRect();
    const rb = b.getBoundingClientRect();
    return rb.width * rb.height - ra.width * ra.height;
  });

  return visible[0];
}

function ensurePositioned(container) {
  const style = getComputedStyle(container);
  if (style.position === "static") container.style.position = "relative";
}

function getOverlay() {
  return document.getElementById(OVERLAY_ID);
}

function removeOverlay() {
  const existing = getOverlay();
  if (existing) existing.remove();
}

function ensureStickerStyles() {
  if (document.getElementById(STICKER_STYLE_ID)) return;

  const style = document.createElement("style");
  style.id = STICKER_STYLE_ID;
  style.textContent = `
    .pitStickerWrap {
      position: absolute;
      left: 50%;
      top: 14px;
      transform: translateX(-50%);
      z-index: 2147483647;
      pointer-events: none;
    }

    .pitSticker {
      position: relative;
      display: inline-block;
      padding: 10px 14px;
      border-radius: 14px;
      background: linear-gradient(180deg, #fff7a8 0%, #ffe05e 100%);
      border: 2px solid rgba(17, 24, 39, 0.92);
      box-shadow:
        0 14px 28px rgba(0, 0, 0, 0.30),
        0 6px 10px rgba(0, 0, 0, 0.22);
      transform: rotate(-2.2deg);
      font: 800 14px/1.1 ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, Arial;
      letter-spacing: 0.2px;
      color: rgba(17, 24, 39, 0.96);
      text-transform: none;
      -webkit-font-smoothing: antialiased;
      text-align: center;
      user-select: none;
      max-width: min(520px, 90vw);
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }

    /* subtle paper speckle */
    .pitSticker::before {
      content: "";
      position: absolute;
      inset: 0;
      border-radius: 12px;
      background:
        radial-gradient(circle at 12px 10px, rgba(255,255,255,0.55) 0 2px, transparent 3px),
        radial-gradient(circle at 42px 28px, rgba(255,255,255,0.35) 0 1.5px, transparent 2.5px),
        radial-gradient(circle at 90px 18px, rgba(255,255,255,0.28) 0 1.5px, transparent 2.5px),
        radial-gradient(circle at 140px 34px, rgba(255,255,255,0.22) 0 1.5px, transparent 2.5px);
      opacity: 0.55;
      pointer-events: none;
      mix-blend-mode: soft-light;
    }

    /* peeled corner */
    .pitSticker::after {
      content: "";
      position: absolute;
      right: -2px;
      top: -2px;
      width: 20px;
      height: 20px;
      border-top-right-radius: 12px;
      background:
        linear-gradient(135deg, rgba(255,255,255,0.9) 0%, rgba(255,255,255,0.45) 55%, rgba(0,0,0,0.12) 56%, rgba(0,0,0,0.0) 100%);
      box-shadow: -2px 2px 0 rgba(17, 24, 39, 0.92);
      clip-path: polygon(0 0, 100% 0, 100% 100%);
      pointer-events: none;
    }
  `;

  (document.head || document.documentElement).appendChild(style);
}

function attachOverlayTo(container) {
  const existing = getOverlay();
  if (existing && existing.parentElement === container) return;
  if (existing) existing.remove();

  ensurePositioned(container);
  ensureStickerStyles();

  const wrap = document.createElement("div");
  wrap.id = OVERLAY_ID;
  wrap.className = "pitStickerWrap";

  const sticker = document.createElement("div");
  sticker.className = "pitSticker";
  sticker.textContent = getChosenCelebrity();

  wrap.appendChild(sticker);

  container.appendChild(wrap);
}

function isMeetInProgress() {
  const video = pickBestVideo();
  return Boolean(video);
}

function tick() {
  if (!isMeetInProgress()) {
    removeOverlay();
    return;
  }

  const video = pickBestVideo();
  if (!video) {
    removeOverlay();
    return;
  }

  const container = video.parentElement || video;
  attachOverlayTo(container);
}

const observer = new MutationObserver(() => tick());
observer.observe(document.documentElement, { subtree: true, childList: true, attributes: true });

tick();
setInterval(tick, 1500);

