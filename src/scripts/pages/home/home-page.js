import HomePresenter from "./home-presenter.js";
import {
  generateCameraSection,
  generateInfoPanel,
  generateFooter,
} from "../../templates.js";
import {
  showElement,
  hideElement,
  setElementText,
  addFadeInAnimation,
  getConfidenceCardClass,
} from "../../utils/index.js";

export default class HomePage {
  #presenter = null;
  #onBack = null;
  #onOpenAlbum = null;

  constructor(options = {}) {
    this.#onBack = options.onBack;
    this.#onOpenAlbum = options.onOpenAlbum;
  }

  async render() {
    return `
      <div class="app-container">
        <header class="header">
          <div class="header-content">
            <div class="header-left">
              <button id="btn-back" class="btn-back" title="Kembali ke Beranda">
                <i data-lucide="arrow-left" width="20" height="20"></i>
              </button>
              <div class="logo">
                <i data-lucide="sprout" width="24" height="24"></i>
                <span>RootFacts</span>
              </div>
            </div>
            <div class="header-right">
              <button id="btn-album" class="btn-album" title="Buku Album Koleksi">
                <i data-lucide="book-open" width="18" height="18"></i>
              </button>
              <div id="header-status" class="status-pill">
                <span id="status-dot" class="status-dot"></span>
                <span id="status-text">Memuat...</span>
              </div>
            </div>
          </div>
        </header>

        <main class="main-content">
          ${generateCameraSection()}
          ${generateInfoPanel()}
        </main>
        ${generateFooter()}
      </div>
    `;
  }

  async afterRender() {
    this.#presenter = new HomePresenter({ view: this });
    await this.#presenter.init();

    if (typeof lucide !== "undefined") {
      lucide.createIcons();
    }

    document.getElementById("btn-back")?.addEventListener("click", () => {
      if (this.#onBack) {
        this.#onBack();
      }
    });

    document.getElementById("btn-album")?.addEventListener("click", () => {
      if (this.#onOpenAlbum) {
        this.#onOpenAlbum();
      }
    });
  }

  destroy() {
    if (this.#presenter) {
      this.#presenter.destroy();
    }
  }

  showStatus(text, isReady) {
    const dot = document.getElementById("status-dot");
    const label = document.getElementById("status-text");

    if (dot) {
      dot.className = `status-dot ${isReady ? "status-ready" : "status-loading"}`;
    }
    if (label) label.textContent = text;
  }

  showLoadingOverlay(message) {
    let overlay = document.getElementById("loading-overlay");

    if (!overlay) {
      overlay = document.createElement("div");
      overlay.id = "loading-overlay";
      overlay.className = "loading-overlay";
      document.body.appendChild(overlay);
    }

    overlay.innerHTML = `
      <div class="loading-overlay-content">
        <div class="loading-ring"></div>
        <p class="loading-overlay-text">${message}</p>
      </div>
    `;

    showElement(overlay);
  }

  hideLoadingOverlay() {
    const overlay = document.getElementById("loading-overlay");
    if (overlay) hideElement(overlay);
  }

  showStateIdle() {
    showElement(document.getElementById("state-idle"));
    hideElement(document.getElementById("state-loading"));
    hideElement(document.getElementById("state-result"));
  }

  showStateLoading() {
    hideElement(document.getElementById("state-idle"));
    showElement(document.getElementById("state-loading"));
    hideElement(document.getElementById("state-result"));
  }

  showStateResult(label, confidence) {
    hideElement(document.getElementById("state-idle"));
    hideElement(document.getElementById("state-loading"));

    const resultCard = document.getElementById("state-result");
    showElement(resultCard);
    addFadeInAnimation(resultCard);

    resultCard.className = `result-card result-main ${getConfidenceCardClass(confidence)}`;

    setElementText(document.getElementById("detected-name"), label);
    setElementText(
      document.getElementById("detected-confidence"),
      `${confidence}%`
    );

    const fill = document.getElementById("confidence-fill");
    if (fill) {
      fill.style.width = `${confidence}%`;
    }
  }

  showFunFactLoading(isLoading) {
    const loadingE1 = document.getElementById("fun-fact-loading");
    const contentE1 = document.getElementById("fun-fact-content");

    if (isLoading) {
      showElement(loadingE1);
      hideElement(contentE1);
    } else {
      hideElement(loadingE1);
      showElement(contentE1);
    }
  }

  updateFunFact(text) {
    const el = document.getElementById("fun-fact-text");
    if (el) {
      el.textContent = text;
      addFadeInAnimation(el);
    }
  }

  getFunFactText() {
    const el = document.getElementById("fun-fact-text");
    return el ? el.textContent : "";
  }

  showCopySuccess() {
    const btn = document.getElementById("btn-copy");
    if (!btn) return;

    const original = btn.innerHTML;
    btn.innerHTML = `<i data-lucide="check" width="18" height="18"></i>`;

    if (typeof lucide !== "undefined") lucide.createIcons();

    setTimeout(() => {
      btn.innerHTML = original;
      if (typeof lucide !== "undefined") lucide.createIcons();
    }, 2000);
  }

  setCameraActive(isActive) {
    const placeholder = document.getElementById("camera-placeholder");
    const overlay = document.getElementById("camera-overlay");
    const btn = document.getElementById("btn-toggle");

    if (isActive) {
      hideElement(placeholder);
      showElement(overlay);
      if (btn) {
        btn.classList.add("active");
        btn.innerHTML = `<i data-lucide="square" width="24" height="24"></i>`;
      }
    } else {
      showElement(placeholder);
      hideElement(overlay);
      if (btn) {
        btn.classList.remove("active");
        btn.innerHTML = `<i data-lucide="scan-line" width="24" height="24"></i>`;
      }
    }

    if (typeof lucide !== "undefined") lucide.createIcons();
  }

  getVideoElement() {
    return document.getElementById("media-video");
  }

  getCameraSelect() {
    return document.getElementById("camera-select");
  }

  getCurrentTone() {
    return document.getElementById("tone-select")?.value ?? "normal";
  }

  updateFPSLabel(fps) {
    const label = document.getElementById("fps-label");
    if (label) label.textContent = `${fps} FPS`;
  }

  onToggleCamera(callback) {
    document.getElementById("btn-toggle")?.addEventListener("click", callback);
  }

  onFPSChange(callback) {
    document.getElementById("fps-slider")?.addEventListener("input", (e) => {
      callback(e.target.value);
    });
  }

  onToneChange(callback) {
    document.getElementById("tone-select")?.addEventListener("change", (e) => {
      callback(e.target.value);
    });
  }

  onCopy(callback) {
    document.getElementById("btn-copy")?.addEventListener("click", callback);
  }
}
