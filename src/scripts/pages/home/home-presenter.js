import CameraService from "../../services/camera.service.js";
import DetectionService from "../../services/detection.service.js";
import RootFactsService from "../../services/rootfacts.service.js";
import { APP_CONFIG } from "../../config.js";
import {
    isValidDetection,
    createDelay,
    logError,
} from "../../utils/index.js";

class HomePresenter {
    #view = null;
    #cameraService = null;
    #detectionService = null;
    #rootFactsService = null;
    #isScanning = false;
    #animationFrameId = null;
    #lastDetectedLabel = null;

    constructor({ view }) {
        this.#view = view;
        this.#cameraService = new CameraService();
        this.#detectionService = new DetectionService();
        this.#rootFactsService = new RootFactsService();
    }

    async init() {
        await this.#loadmodels();
        this.#bindEvents();
    }

    async #loadmodels() {
        try {
            this.#view.showStatus("Memuat model deteksi...", false);
            this.#view.showLoadingOverlay("Memuat Model Deteksi... 0%");

            await this.#detectionService.loadModel((progress) => {
                this.#view.showLoadingOverlay(`Memuat Model Deteksi... ${progress}%`);
            });

            this.#view.showLoadingOverlay("Memuat model AI... 0%");

            await this.#rootFactsService.loadModel((progress) => {
                this.#view.showLoadingOverlay(`Memuat model AI... ${progress}%`);
            });

            this.#view.hideLoadingOverlay();
            this.#view.showStatus("Siap", true);
            console.log("Semua model berhasil dimuat.");
        } catch (error) {
            logError("loadModels", error);
            this.#view.showStatus("Gagal memuat model", false);
            this.#view.hideLoadingOverlay();
        }
    }

    #bindEvents() {
        this.#view.onToggleCamera(()=> this.#handleToggleCamera());
        this.#view.onFPSChange((fps) => this.#handleFPSChange(fps));
        this.#view.onToneChange((tone) => this.#handleToneChange(tone));
        this.#view.onCopy(() => this.#handleCopy());
    }

    async #handleToggleCamera() {
        if (this.#isScanning) {
            this.#stopScanning();
        } else {
            await this.#startScanning();
        }
    }

    #handleFPSChange(fps) {
        this.#cameraService.setFPS(Number(fps));
        this.#view.updateFPSLabel(fps);
    }

    #handleToneChange(tone) {
        this.#rootFactsService.setTone(tone);
    }

    async #handleCopy() {
        const text = this.#view.getFunFactText();
        if (!text) return;

        try {
            await navigator.clipboard.writeText(text);
            this.#view.showCopySuccess();
        } catch (error) {
            logError("copy", error);
        }
    }

    async #startScanning() {
        try {
            const cameraSelect = this.#view.getCameraSelect();
            await this.#cameraService.startCamera(
                "media-video",
                "overlay-canvas",
                cameraSelect
            );

            this.#isScanning = true;
            this.#view.setCameraActive(true);
            this.#view.showStateLoading();
            this.#lastDetectedLabel = null;

            this.#runDetectionLoop();
        } catch (error) {
            logError("startScanning", error);
            this.#view.showStatus(error.message, false);
        }
    }

    #stopScanning() {
        this.#isScanning = false;

        if (this.#animationFrameId) {
            cancelAnimationFrame(this.#animationFrameId);
            this.#animationFrameId = null;
        }

        this.#cameraService.stopCamera();
        this.#view.setCameraActive(false);
        this.#view.showStateIdle();
        this.#lastDetectedLabel = null;
    }

    #runDetectionLoop() {
        const loop = async (now) => {
            if (!this.#isScanning) return;

            if(this.#cameraService.shouldProcessFrame(now)) {
                await this.#processFrame();
            }

            this.#animationFrameId = requestAnimationFrame(loop);
        };

        this.#animationFrameId = requestAnimationFrame(loop);
    }

    async #processFrame() {
        const video = this.#view.getVideoElement();
        if (!video || video.readyState < 2) return;

        try {
            const result = await this.#detectionService.predict(video);
            if (!result) return;

            if (isValidDetection(result)) {
                if (result.label !== this.#lastDetectedLabel) {
                    this.#lastDetectedLabel = result.label;
                    await this.#handleDetection(result);
                }
            }
        } catch (error) {
            logError("processFrame", error);
        }
    }

    async #handleDetection(result) {
        const tone = this.#view.getCurrentTone();

        this.#view.showStateResult(result.label, result.confidence);
        this.#view.showFunFactLoading(true);

        try {
            await createDelay(APP_CONFIG.analyzingDelay);

            const fact = await this.#rootFactsService.generateFacts(
                result.label, 
                tone
            );
            this.#view.updateFunFact(fact);

            // Simpan ke Buku Album Koleksi
            this.#saveToCollection(result.label, fact);
        } catch (error) {
            logError("handleDetection", error);
            this.#view.updateFunFact("Gagal menghasilkan fakta. Coba lagi.");
        } finally {
            this.#view.showFunFactLoading(false);
        }
    }

    #saveToCollection(label, fact) {
        try {
            const collection = JSON.parse(localStorage.getItem("rootfacts_collection") || "[]");
            const normalizedLabel = label.charAt(0).toUpperCase() + label.slice(1).toLowerCase();

            if (!collection.includes(normalizedLabel)) {
                collection.push(normalizedLabel);
                localStorage.setItem("rootfacts_collection", JSON.stringify(collection));

                const savedFacts = JSON.parse(localStorage.getItem("rootfacts_saved_facts") || "{}");
                savedFacts[normalizedLabel] = fact;
                localStorage.setItem("rootfacts_saved_facts", JSON.stringify(savedFacts));

                this.#showUnlockToast(normalizedLabel);
            } else {
                const savedFacts = JSON.parse(localStorage.getItem("rootfacts_saved_facts") || "{}");
                if (!savedFacts[normalizedLabel]) {
                    savedFacts[normalizedLabel] = fact;
                    localStorage.setItem("rootfacts_saved_facts", JSON.stringify(savedFacts));
                }
            }
        } catch (error) {
            console.error("Gagal menyimpan ke koleksi album:", error);
        }
    }

    #showUnlockToast(label) {
        const vegNamesIndo = {
            "Beetroot": "Bit",
            "Paprika": "Paprika",
            "Cabbage": "Kubis",
            "Carrot": "Wortel",
            "Cauliflower": "Kembang Kol",
            "Chilli": "Cabai",
            "Corn": "Jagung",
            "Cucumber": "Mentimun",
            "Eggplant": "Terong",
            "Garlic": "Bawang Putih",
            "Ginger": "Jahe",
            "Lettuce": "Selada",
            "Onion": "Bawang Merah",
            "Peas": "Kacang Polong",
            "Potato": "Kentang",
            "Turnip": "Lobak",
            "Soybean": "Kedelai",
            "Spinach": "Bayam"
        };
        const indName = vegNamesIndo[label] || label;

        const toast = document.createElement("div");
        toast.className = "toast-unlocked";
        toast.innerHTML = `
            <div class="toast-unlocked-icon">
                <i data-lucide="award" width="20" height="20"></i>
            </div>
            <div class="toast-unlocked-content">
                <div class="toast-unlocked-title">🎉 Spesimen Baru Terbuka!</div>
                <div class="toast-unlocked-desc"><strong>${indName}</strong> telah ditambahkan ke Buku Album Koleksi Anda.</div>
            </div>
        `;
        document.body.appendChild(toast);

        if (typeof lucide !== "undefined") {
            lucide.createIcons({
                attrs: { class: 'lucide' },
                nameAttr: 'data-lucide',
                node: toast
            });
        }

        setTimeout(() => {
            toast.classList.add("show");
        }, 100);

        setTimeout(() => {
            toast.classList.remove("show");
            setTimeout(() => {
                toast.remove();
            }, 500);
        }, 5000);
    }

    destroy() {
        this.#stopScanning();
    }
}

export default HomePresenter;