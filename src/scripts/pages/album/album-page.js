const VEGETABLES_DATABASE = [
  { id: "Beetroot", nameEn: "Beetroot", nameId: "Bit", icon: "carrot", theme: "beetroot" },
  { id: "Paprika", nameEn: "Paprika", nameId: "Paprika", icon: "carrot", theme: "paprika" },
  { id: "Cabbage", nameEn: "Cabbage", nameId: "Kubis", icon: "sprout", theme: "cabbage" },
  { id: "Carrot", nameEn: "Carrot", nameId: "Wortel", icon: "carrot", theme: "carrot" },
  { id: "Cauliflower", nameEn: "Cauliflower", nameId: "Kembang Kol", icon: "sprout", theme: "cauliflower" },
  { id: "Chilli", nameEn: "Chilli", nameId: "Cabai", icon: "carrot", theme: "chilli" },
  { id: "Corn", nameEn: "Corn", nameId: "Jagung", icon: "sprout", theme: "corn" },
  { id: "Cucumber", nameEn: "Cucumber", nameId: "Mentimun", icon: "carrot", theme: "cucumber" },
  { id: "Eggplant", nameEn: "Eggplant", nameId: "Terong", icon: "carrot", theme: "eggplant" },
  { id: "Garlic", nameEn: "Garlic", nameId: "Bawang Putih", icon: "leaf", theme: "garlic" },
  { id: "Ginger", nameEn: "Ginger", nameId: "Jahe", icon: "leaf", theme: "ginger" },
  { id: "Lettuce", nameEn: "Lettuce", nameId: "Selada", icon: "sprout", theme: "lettuce" },
  { id: "Onion", nameEn: "Onion", nameId: "Bawang Merah", icon: "leaf", theme: "onion" },
  { id: "Peas", nameEn: "Peas", nameId: "Kacang Polong", icon: "sprout", theme: "peas" },
  { id: "Potato", nameEn: "Potato", nameId: "Kentang", icon: "carrot", theme: "potato" },
  { id: "Turnip", nameEn: "Turnip", nameId: "Lobak", icon: "carrot", theme: "turnip" },
  { id: "Soybean", nameEn: "Soybean", nameId: "Kedelai", icon: "sprout", theme: "soybean" },
  { id: "Spinach", nameEn: "Spinach", nameId: "Bayam", icon: "sprout", theme: "spinach" }
];

export default class AlbumPage {
  #onBack = null;
  #unlockedList = [];
  #savedFacts = {};

  constructor(options = {}) {
    this.#onBack = options.onBack;
    this.#loadCollectionData();
  }

  #loadCollectionData() {
    try {
      this.#unlockedList = JSON.parse(localStorage.getItem("rootfacts_collection") || "[]");
      this.#savedFacts = JSON.parse(localStorage.getItem("rootfacts_saved_facts") || "{}");
    } catch (e) {
      console.error("Gagal memuat data koleksi:", e);
      this.#unlockedList = [];
      this.#savedFacts = {};
    }
  }

  async render() {
    const totalCount = VEGETABLES_DATABASE.length;
    const unlockedCount = this.#unlockedList.length;
    const progressPercent = Math.round((unlockedCount / totalCount) * 100);

    return `
      <div class="lp-wrapper ab-page-bg">
        <!-- NAVIGATION -->
        <nav class="lp-nav">
          <div class="lp-nav-container">
            <div class="lp-logo">
              <i data-lucide="sprout" class="lp-logo-icon"></i>
              <span>RootFacts<span class="logo-dot">.</span></span>
            </div>
            <button id="btn-album-back" class="lp-btn lp-btn-nav">
              <i data-lucide="arrow-left" width="16" height="16"></i>
              <span>Kembali</span>
            </button>
          </div>
        </nav>

        <main class="lp-container" style="padding: 3rem 1.5rem 5rem 1.5rem;">
          <!-- PROGRESS BOARD -->
          <div class="ab-progress-card">
            <div class="ab-progress-glow"></div>
            <div class="ab-progress-content">
              <span class="ab-progress-tag">Buku Album Koleksi</span>
              <h1 class="ab-progress-title">Herbarium Virtual Anda</h1>
              <p class="ab-progress-desc">
                Kumpulkan ke-18 jenis sayuran, bumbu, dan umbi tanaman akar dengan memindainya menggunakan kamera AI RootFacts. Setiap sayuran yang berhasil diidentifikasi akan membuka lembaran ensiklopedia di bawah ini!
              </p>
              <div class="ab-bar-container">
                <div class="ab-bar-header">
                  <span>Kemajuan Koleksi</span>
                  <span class="ab-bar-count"><strong>${unlockedCount}</strong> dari <strong>${totalCount}</strong> Terbuka (${progressPercent}%)</span>
                </div>
                <div class="ab-bar-track">
                  <div class="ab-bar-fill" style="width: ${progressPercent}%"></div>
                </div>
              </div>
            </div>
          </div>

          <!-- DUMMY ACTION TO SIMULATE UNLOCKING IF NOTHING OPEN -->
          ${unlockedCount === 0 ? `
            <div class="ab-demo-alert">
              <i data-lucide="info" width="18" height="18" class="text-carrot"></i>
              <span><strong>Belum ada sayur terbuka?</strong> Klik salah satu kartu sayur di <a href="#simulasi" id="lnk-jump-sim" class="text-carrot" style="text-decoration: underline;">Uji Coba Simulasi</a> di Beranda, atau gunakan kamera scanner untuk membuka koleksi pertama Anda!</span>
            </div>
          ` : ""}

          <!-- VEGETABLE GRID -->
          <div class="ab-grid">
            ${VEGETABLES_DATABASE.map(veg => this.#generateVegetableCard(veg)).join("")}
          </div>
        </main>

        <!-- ENCYCLOPEDIA MODAL POPUP -->
        <div id="ab-modal-overlay" class="ab-modal-overlay">
          <div class="ab-modal-card">
            <button id="btn-modal-close" class="ab-modal-close-btn">
              <i data-lucide="x" width="20" height="20"></i>
            </button>
            <div class="ab-modal-header-bg" id="ab-modal-theme-header"></div>
            <div class="ab-modal-body">
              <div class="ab-modal-icon-wrapper" id="ab-modal-theme-icon-bg">
                <i data-lucide="sprout" class="ab-modal-icon" id="ab-modal-icon"></i>
              </div>
              <div class="ab-modal-badge">
                <i data-lucide="award" width="14" height="14"></i>
                <span>Spesimen Terkoleksi</span>
              </div>
              <h2 id="ab-modal-title">Nama Sayur</h2>
              <span id="ab-modal-sub" class="ab-modal-subtitle">Nama Latin/Inggris</span>
              
              <div class="ab-modal-fact-box">
                <div class="ab-modal-fact-title-row">
                  <i data-lucide="lightbulb" class="text-accent" width="18" height="18"></i>
                  <span>Fakta Unik AI</span>
                </div>
                <p id="ab-modal-fact-text" class="ab-modal-fact-content">Fakta menarik sayuran di sini...</p>
              </div>

              <div style="display: flex; justify-content: center;">
                <button id="btn-modal-ok" class="lp-btn lp-btn-primary" style="width: 100%; max-width: 200px;">
                  Selesai Membaca
                </button>
              </div>
            </div>
          </div>
        </div>

        <!-- FOOTER -->
        <footer class="lp-footer">
          <div class="lp-container">
            <div class="lp-footer-content">
              <div class="lp-footer-logo">
                <i data-lucide="sprout" width="20" height="20"></i>
                <span>RootFacts AI</span>
              </div>
              <p class="lp-footer-text">&copy; 2026 RootFacts AI. Buku Album Koleksi Herbarium Virtual. Hak Cipta Dilindungi.</p>
            </div>
          </div>
        </footer>
      </div>
    `;
  }

  #generateVegetableCard(veg) {
    const isUnlocked = this.#unlockedList.includes(veg.id);
    const cardClass = isUnlocked ? `ab-card ab-unlocked ab-theme-${veg.theme}` : "ab-card ab-locked";
    const indName = veg.nameId;
    const enName = veg.nameEn;

    if (isUnlocked) {
      return `
        <div class="${cardClass}" data-veg-id="${veg.id}" data-veg-index="${VEGETABLES_DATABASE.indexOf(veg)}">
          <div class="ab-card-icon-bg">
            <i data-lucide="${veg.icon}" class="ab-card-icon"></i>
          </div>
          <h3>${indName}</h3>
          <span class="ab-card-sub">${enName}</span>
          <div class="ab-card-badge">
            <i data-lucide="check-circle" width="12" height="12"></i>
            <span>Terbuka</span>
          </div>
        </div>
      `;
    } else {
      return `
        <div class="${cardClass}" data-veg-name="${indName}">
          <div class="ab-card-icon-bg">
            <i data-lucide="lock" class="ab-card-icon"></i>
          </div>
          <h3>${indName}</h3>
          <span class="ab-card-sub">???</span>
          <div class="ab-card-badge">
            <i data-lucide="lock" width="10" height="10"></i>
            <span>Terkunci</span>
          </div>
        </div>
      `;
    }
  }

  async afterRender() {
    if (typeof lucide !== "undefined") {
      lucide.createIcons();
    }

    // Back navigation binding
    document.getElementById("btn-album-back")?.addEventListener("click", () => {
      if (this.#onBack) this.#onBack();
    });

    document.getElementById("lnk-jump-sim")?.addEventListener("click", (e) => {
      e.preventDefault();
      if (this.#onBack) this.#onBack();
      setTimeout(() => {
        const scEl = document.getElementById("simulasi");
        if (scEl) scEl.scrollIntoView({ behavior: "smooth" });
      }, 300);
    });

    // Unlocked cards click binding to open encyclopedia modal
    const unlockedCards = document.querySelectorAll(".ab-card.ab-unlocked");
    const overlay = document.getElementById("ab-modal-overlay");
    const modalTitle = document.getElementById("ab-modal-title");
    const modalSub = document.getElementById("ab-modal-sub");
    const modalFact = document.getElementById("ab-modal-fact-text");
    const modalIcon = document.getElementById("ab-modal-icon");
    const themeHeader = document.getElementById("ab-modal-theme-header");
    const themeIconBg = document.getElementById("ab-modal-theme-icon-bg");

    unlockedCards.forEach(card => {
      card.addEventListener("click", () => {
        const index = card.dataset.vegIndex;
        const veg = VEGETABLES_DATABASE[index];
        if (!veg) return;

        const factText = this.#savedFacts[veg.id] || `Fakta gizi tentang ${veg.nameId} dapat ditemukan di sini! Sayuran ini sangat bermanfaat bagi tubuh Anda.`;

        // Set content
        modalTitle.textContent = veg.nameId;
        modalSub.textContent = `${veg.nameEn} Specimen`;
        modalFact.textContent = factText;

        // Reset theme classes on modal elements
        themeHeader.className = "ab-modal-header-bg";
        themeIconBg.className = "ab-modal-icon-wrapper";
        themeHeader.classList.add(`ab-theme-${veg.theme}`);
        themeIconBg.classList.add(`ab-theme-${veg.theme}`);

        // Update icon attribute
        modalIcon.setAttribute("data-lucide", veg.icon);
        if (typeof lucide !== "undefined") {
          lucide.createIcons({
            attrs: { class: 'ab-modal-icon' },
            nameAttr: 'data-lucide',
            node: themeIconBg
          });
        }

        // Show overlay with class
        overlay.classList.add("show");
      });
    });

    // Locked cards click binding (wiggle animation for gamification)
    const lockedCards = document.querySelectorAll(".ab-card.ab-locked");
    lockedCards.forEach(card => {
      card.addEventListener("click", () => {
        card.classList.add("wiggle");
        
        // Remove wiggle class after animation
        setTimeout(() => {
          card.classList.remove("wiggle");
        }, 500);

        // Show a temporary absolute tooltip or simple notice
        const notice = document.createElement("div");
        notice.className = "ab-locked-notice";
        notice.innerHTML = `
          <i data-lucide="lock" width="14" height="14"></i>
          <span>Pindai <strong>${card.dataset.vegName}</strong> asli untuk membuka ensiklopedia sayur ini!</span>
        `;
        document.body.appendChild(notice);

        if (typeof lucide !== "undefined") {
          lucide.createIcons({
            attrs: { class: 'lucide' },
            nameAttr: 'data-lucide',
            node: notice
          });
        }

        setTimeout(() => {
          notice.classList.add("show");
        }, 10);

        setTimeout(() => {
          notice.classList.remove("show");
          setTimeout(() => {
            notice.remove();
          }, 400);
        }, 3000);
      });
    });

    // Modal close bindings
    const closeModal = () => {
      overlay.classList.remove("show");
    };

    document.getElementById("btn-modal-close")?.addEventListener("click", closeModal);
    document.getElementById("btn-modal-ok")?.addEventListener("click", closeModal);
    overlay?.addEventListener("click", (e) => {
      if (e.target === overlay) {
        closeModal();
      }
    });
  }

  destroy() {
    // No background animation loops in the album book page
  }
}
