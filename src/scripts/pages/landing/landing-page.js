export default class LandingPage {
  #onStartScan = null;
  #onOpenAlbum = null;

  constructor(options = {}) {
    this.#onStartScan = options.onStartScan;
    this.#onOpenAlbum = options.onOpenAlbum;
  }

  async render() {
    return `
      <div class="lp-wrapper">
        <!-- NAVIGATION -->
        <nav class="lp-nav">
          <div class="lp-nav-container">
            <div class="lp-logo">
              <i data-lucide="sprout" class="lp-logo-icon"></i>
              <span>RootFacts<span class="logo-dot">.</span></span>
            </div>
            <div class="lp-nav-links">
              <a href="#fitur" class="lp-nav-link">Fitur</a>
              <a href="#cara-kerja" class="lp-nav-link">Cara Kerja</a>
              <a href="#simulasi" class="lp-nav-link">Coba Simulasi</a>
              <a href="#" id="lnk-album" class="lp-nav-link" style="color: var(--lp-primary-dark); font-weight: 700;">Buku Album 🌱</a>
            </div>
            <button class="lp-btn lp-btn-nav btn-start-scan">
              <span>Buka Scanner</span>
              <i data-lucide="scan" width="16" height="16"></i>
            </button>
          </div>
        </nav>

        <!-- HERO SECTION -->
        <section class="lp-hero">
          <div class="lp-hero-bg-glow"></div>
          <div class="lp-container lp-hero-grid">
            <div class="lp-hero-text">
              <div class="lp-badge">
                <i data-lucide="scan" width="14" height="14"></i>
                <span>AI-Powered Vegetable & Plant Recognition</span>
              </div>
              <h1 class="lp-hero-title">Kenali Sayuran Anda secara Instan & Temukan Fakta Unik AI</h1>
              <p class="lp-hero-subtitle">
                Arahkan kamera ke sayuran atau tanaman akar di sekitar Anda. AI kami akan mendeteksi jenisnya secara real-time langsung di browser dan menyajikan fakta gizi, sejarah unik, serta tips menarik dengan gaya bahasa pilihan Anda!
              </p>
              <div class="lp-hero-actions">
                <button class="lp-btn lp-btn-primary btn-start-scan">
                  <span>Mulai Pindai Sekarang</span>
                  <i data-lucide="arrow-right" width="18" height="18"></i>
                </button>
                <a href="#simulasi" class="lp-btn lp-btn-secondary">
                  <span>Coba Simulasi</span>
                </a>
              </div>
              <div class="lp-hero-stats">
                <div class="lp-stat-item">
                  <span class="stat-num">100%</span>
                  <span class="stat-desc">Lokal di Browser</span>
                </div>
                <div class="lp-stat-divider"></div>
                <div class="lp-stat-item">
                  <span class="stat-num">4+</span>
                  <span class="stat-desc">Gaya Bahasa</span>
                </div>
                <div class="lp-stat-divider"></div>
                <div class="lp-stat-item">
                  <span class="stat-num">0s</span>
                  <span class="stat-desc">Tanpa Registrasi</span>
                </div>
              </div>
            </div>
            <div class="lp-hero-visual">
              <div class="lp-phone-wrapper">
                <div class="lp-phone-container">
                  <div class="lp-phone-screen">
                    <div class="mock-app-header">
                      <i data-lucide="sprout" width="16" height="16"></i>
                      <span>RootFacts AI</span>
                      <span class="mock-status-dot"></span>
                    </div>
                    <div class="mock-camera-viewport">
                      <img src="https://images.unsplash.com/photo-1598170845058-32b9d6a5da37?auto=format&fit=crop&q=80&w=400" alt="Carrot Scanner Mock" class="mock-cam-img">
                      <div class="mock-scanner-laser"></div>
                      <div class="mock-scanner-frame"></div>
                      <div class="mock-tag-overlay">Wortel (Carrot) - 96%</div>
                    </div>
                    <div class="mock-app-content">
                      <div class="mock-result-card">
                        <div class="mock-detected-badge">
                          <i data-lucide="check-circle" width="12" height="12"></i>
                          <span>Terdeteksi: Wortel</span>
                        </div>
                        <div class="mock-fact-card">
                          <div class="mock-fact-icon">
                            <i data-lucide="lightbulb" width="18" height="18"></i>
                          </div>
                          <p class="mock-fact-text">Tahukah Anda? Wortel pertama yang dibudidayakan di dunia sebenarnya berwarna ungu dan kuning, bukan oranye!</p>
                        </div>
                        <div class="mock-confidence-bar">
                          <div class="mock-conf-fill"></div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div class="lp-phone-shadow"></div>
              </div>
            </div>
          </div>
        </section>

        <!-- FEATURES SECTION -->
        <section id="fitur" class="lp-features">
          <div class="lp-container">
            <div class="lp-section-header">
              <span class="lp-section-tag">Fitur Unggulan</span>
              <h2 class="lp-section-title">Teknologi Cerdas di Sisi Anda</h2>
              <p class="lp-section-desc">RootFacts menggabungkan dua model kecerdasan buatan mutakhir langsung di dalam browser Anda untuk memberikan pengalaman tercepat dan teraman.</p>
            </div>
            <div class="lp-features-grid">
              <div class="lp-feature-card">
                <div class="feature-icon-wrapper">
                  <i data-lucide="camera" class="feature-icon"></i>
                </div>
                <h3>AI Computer Vision Real-time</h3>
                <p>Mendeteksi sayuran seketika dari tangkapan kamera video Anda menggunakan model deep learning TensorFlow.js yang berjalan 100% lokal.</p>
              </div>
              <div class="lp-feature-card">
                <div class="feature-icon-wrapper">
                  <i data-lucide="languages" class="feature-icon"></i>
                </div>
                <h3>Fakta Kustom Sesuai Selera</h3>
                <p>Gunakan generator teks cerdas berbasis model Transformers.js untuk membaca fakta dengan gaya bahasa pilihan Anda: Lucu, Santai, Profesional, atau Normal!</p>
              </div>
              <div class="lp-feature-card">
                <div class="feature-icon-wrapper">
                  <i data-lucide="shield-check" class="feature-icon"></i>
                </div>
                <h3>Privasi 100% Terjaga</h3>
                <p>Tidak ada data gambar atau video yang dikirim ke server luar. Semua analisis dilakukan secara lokal di perangkat Anda, menjaga keamanan privasi penuh.</p>
              </div>
            </div>
          </div>
        </section>

        <!-- HOW IT WORKS -->
        <section id="cara-kerja" class="lp-steps">
          <div class="lp-container">
            <div class="lp-section-header">
              <span class="lp-section-tag">Cara Kerja</span>
              <h2 class="lp-section-title">Hanya dengan 3 Langkah Mudah</h2>
              <p class="lp-section-desc">Jelajahi keunikan dunia sayuran dengan proses yang sangat praktis dan instan.</p>
            </div>
            <div class="lp-steps-grid">
              <div class="lp-step-card">
                <span class="step-num">01</span>
                <h3>Buka & Izinkan Kamera</h3>
                <p>Klik tombol scanner, dan berikan izin akses kamera pada browser Anda agar sistem AI dapat menangkap objek.</p>
              </div>
              <div class="lp-step-card">
                <span class="step-num">02</span>
                <h3>Arahkan ke Sayuran</h3>
                <p>Posisikan sayuran atau tanaman akar di dalam bingkai pemindaian. AI akan otomatis melacak dan mengenali sayuran tersebut.</p>
              </div>
              <div class="lp-step-card">
                <span class="step-num">03</span>
                <h3>Baca Fakta Seru AI</h3>
                <p>Dalam sekejap, ulasan fakta menarik, kandungan gizi, atau lelucon lucu tentang sayuran tersebut siap untuk Anda nikmati!</p>
              </div>
            </div>
          </div>
        </section>

        <!-- INTERACTIVE SIMULATION SHOWCASE -->
        <section id="simulasi" class="lp-showcase">
          <div class="lp-container">
            <div class="lp-section-header">
              <span class="lp-section-tag">Uji Coba Interaktif</span>
              <h2 class="lp-section-title">Rasakan Kecanggihan AI RootFacts</h2>
              <p class="lp-section-desc">Pilih salah satu ikon sayur di bawah ini untuk mensimulasikan hasil pemindaian dan fakta menarik yang disajikan oleh AI kami secara instan!</p>
            </div>
            <div class="lp-showcase-content">
              <div class="showcase-selector">
                <div class="showcase-card active" data-veg="wortel">
                  <div class="showcase-icon-bg wortel-bg">
                    <i data-lucide="carrot" class="showcase-icon text-carrot"></i>
                  </div>
                  <h4>Wortel</h4>
                  <span class="showcase-badge">98% Cocok</span>
                </div>
                <div class="showcase-card" data-veg="tomat">
                  <div class="showcase-icon-bg tomat-bg">
                    <i data-lucide="leaf" class="showcase-icon text-tomat"></i>
                  </div>
                  <h4>Tomat</h4>
                  <span class="showcase-badge">95% Cocok</span>
                </div>
                <div class="showcase-card" data-veg="brokoli">
                  <div class="showcase-icon-bg brokoli-bg">
                    <i data-lucide="sprout" class="showcase-icon text-brokoli"></i>
                  </div>
                  <h4>Brokoli</h4>
                  <span class="showcase-badge">92% Cocok</span>
                </div>
                <div class="showcase-card" data-veg="kentang">
                  <div class="showcase-icon-bg kentang-bg">
                    <i data-lucide="grape" class="showcase-icon text-kentang"></i>
                  </div>
                  <h4>Kentang</h4>
                  <span class="showcase-badge">94% Cocok</span>
                </div>
              </div>
              <div class="showcase-result-display">
                <div id="sc-display-card" class="sc-display-card">
                  <div class="sc-card-header">
                    <div class="sc-detected-badge">
                      <i data-lucide="check-circle" width="14" height="14"></i>
                      <span id="sc-detected-name">Wortel (Carrot)</span>
                    </div>
                    <div class="sc-confidence-pill">
                      <span>Kepercayaan:</span>
                      <span id="sc-confidence-value" class="sc-conf-val">98%</span>
                    </div>
                  </div>
                  <div class="sc-confidence-bar-wrapper">
                    <div class="sc-confidence-track">
                      <div id="sc-confidence-fill" class="sc-confidence-fill" style="width: 98%"></div>
                    </div>
                  </div>
                  <div class="sc-fact-box">
                    <div class="sc-fact-icon">
                      <i data-lucide="lightbulb" class="text-primary" width="22" height="22"></i>
                    </div>
                    <p id="sc-fact-text" class="sc-fact-text">
                      Wortel awalnya dibudidayakan bukan untuk dimakan umbinya, melainkan daun dan bijinya yang harum! Bahkan, wortel pertama yang tercatat berwarna ungu dan kuning, bukan oranye. Warna oranye baru populer pada abad ke-17 di Belanda sebagai penghormatan kepada William of Orange.
                    </p>
                  </div>
                  <div class="sc-card-footer">
                    <i data-lucide="info" width="14" height="14"></i>
                    <span>Simulasi ini menggunakan model AI yang sesungguhnya di dalam aplikasi.</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <!-- BOTTOM CTA BANNER -->
        <section class="lp-bottom-cta">
          <div class="lp-container">
            <div class="lp-cta-card">
              <div class="lp-cta-bg"></div>
              <div class="lp-cta-content">
                <h2>Siap Menjelajahi Rahasia Unik Sayuran Anda?</h2>
                <p>Mulai pemindaian langsung di browser Anda sekarang secara gratis, tanpa instalasi apa pun, dan offline-ready.</p>
                <button class="lp-btn lp-btn-primary btn-start-scan">
                  <span>Luncurkan Kamera Scanner</span>
                  <i data-lucide="scan" width="20" height="20"></i>
                </button>
              </div>
            </div>
          </div>
        </section>

        <!-- FOOTER -->
        <footer class="lp-footer">
          <div class="lp-container">
            <div class="lp-footer-content">
              <div class="lp-footer-logo">
                <i data-lucide="sprout" width="20" height="20"></i>
                <span>RootFacts AI</span>
              </div>
              <p class="lp-footer-text">&copy; 2026 RootFacts AI. Dibuat dengan TensorFlow.js & Transformers.js. Hak Cipta Dilindungi.</p>
            </div>
          </div>
        </footer>
      </div>
    `;
  }

  async afterRender() {
    if (typeof lucide !== "undefined") {
      lucide.createIcons();
    }

    document.getElementById("lnk-album")?.addEventListener("click", (e) => {
      e.preventDefault();
      if (this.#onOpenAlbum) this.#onOpenAlbum();
    });

    document.querySelectorAll(".btn-start-scan").forEach((btn) => {
      btn.addEventListener("click", () => {
        if (this.#onStartScan) this.#onStartScan();
      });
    });

    const vegCards = document.querySelectorAll(".showcase-card");
    const detectedName = document.getElementById("sc-detected-name");
    const confidenceVal = document.getElementById("sc-confidence-value");
    const confidenceFill = document.getElementById("sc-confidence-fill");
    const factText = document.getElementById("sc-fact-text");
    const showcaseDisplay = document.getElementById("sc-display-card");

    const factsData = {
      wortel: {
        name: "Wortel (Carrot)",
        confidence: 98,
        fact: "Wortel awalnya dibudidayakan bukan untuk dimakan umbinya, melainkan daun dan bijinya yang harum! Bahkan, wortel pertama yang tercatat berwarna ungu dan kuning, bukan oranye. Warna oranye baru populer pada abad ke-17 di Belanda sebagai penghormatan kepada William of Orange.",
      },
      tomat: {
        name: "Tomat (Tomato)",
        confidence: 95,
        fact: "Tomat secara botani diklasifikasikan sebagai buah karena memiliki biji di dalamnya. Namun, secara kuliner tomat dinikmati sebagai sayuran. Tomat mengandung Lycopene, senyawa antioksidan kuat yang memberikan warna merah cerah serta menjaga kesehatan jantung kita.",
      },
      brokoli: {
        name: "Brokoli (Broccoli)",
        confidence: 92,
        fact: "Kepala brokoli hijau yang biasa kita makan sebenarnya adalah ribuan kuncup bunga yang belum mekar! Jika dibiarkan di tanah tanpa dipanen, mereka akan mekar menjadi bunga kuning kecil yang indah. Kandungan vitamin C-nya pun melimpah, bahkan melampaui jeruk!",
      },
      kentang: {
        name: "Kentang (Potato)",
        confidence: 94,
        fact: "Kentang adalah makanan pertama yang berhasil ditanam di luar angkasa! Pada tahun 1995, NASA bekerja sama dengan Universitas Wisconsin menguji coba menanam kentang di pesawat luar angkasa Columbia dan sukses tumbuh dengan subur.",
      },
    };

    vegCards.forEach((card) => {
      card.addEventListener("click", () => {
        vegCards.forEach((c) => c.classList.remove("active"));
        card.classList.add("active");

        const vegType = card.dataset.veg;
        const data = factsData[vegType];

        if (data) {
          showcaseDisplay.style.opacity = "0.3";
          showcaseDisplay.style.transform = "translateY(4px)";

          setTimeout(() => {
            detectedName.textContent = data.name;
            confidenceVal.textContent = `${data.confidence}%`;
            confidenceFill.style.width = `${data.confidence}%`;
            factText.textContent = data.fact;

            showcaseDisplay.style.opacity = "1";
            showcaseDisplay.style.transform = "translateY(0)";
          }, 150);
        }
      });
    });
  }

  destroy() {
    // No dynamic background processes to clean up on landing page
  }
}
