import { TRANSFORMERS_CONFIG } from "../config";
import { isWebGPUSupported } from "../utils/index.js";

class RootFactsService {
  constructor() {
    this.generator = null;
    this.isModelLoaded = false;
    this.isGenerating = false;
    this.currentBackend = null;
    this.currentTone = "normal";
  }

  // TODO [Basic] Muat model dan inisialisasi pipeline text2text-generation
  // TODO [Advance] Implementasikan strategi Backend Adaptive
  async _initBacked() {
    if (isWebGPUSupported()) {
      try {
        console.log("Transformers.js mencoba WebGPU...");
        return "webgpu";
      } catch {
        console.warn("WebGPU tidak tersedia, fallback ke wasm.");
      }
    }
    return "wasm";
  }

  // [Basic] Muat model Transformers.js
  async loadModel(onProgress) {
    const { pipeline } = window.Transformers;

    try {
      const device = await this._initBacked();
      this.currentBackend = device;
      
      if (onProgress) onProgress(10);

      this.generator = await pipeline(
        "text2text-generation",
        TRANSFORMERS_CONFIG.modelName,
        {
          device,
          dtype: TRANSFORMERS_CONFIG.dtype,
          progress_callback: (info) => {
            if (onProgress && info.progress) {
              onProgress(10 + Math.floor(info.progress * 0.9));
            }
          },
        }
      );

      this.isModelLoaded = true;
      if (onProgress) onProgress(100);
      console.log(`Transformers.js siap. Backend: ${device}`);
    } catch (error) {
      if (this.currentBackend === "webgpu") {
        console.warn("WebGPU gagal, fallback ke wasm.");
        this.currentBackend = "wasm";
        this.generator = await pipeline(
          "text2text-generation",
          TRANSFORMERS_CONFIG.modelName,
          { device: "wasm" }
        );
        this.isModelLoaded = true;
        if (onProgress) onProgress(100);
      } else {
        throw error;
      }
    }
  }

  // TODO [Advance] Konfigurasi tone fakta yang dihasilkan
  setTone(tone) {
    this.currentTone = tone;
  }

  // TODO [Advance] Buat prompt berdasarkan Tone
  _buildPrompt(vegetable, tone) {
    const clean = vegetable
      .replace(/[^a-zA-Z0-9\s]/g, "")
      .trim()
      .substring(0, 50);

    const toneMap = {
      normal: `Share one interesting fun fact about ${clean} vegetable in 2-3 sentences.`,
      funny: `Tell a short funny and humorous fun fact about ${clean} vegetable in 2-3 sentences. Be playful and witty.`,
      professional: `Provide one scientifically accurate and informative fact about ${clean} vegetable in 2-3 sentences. Use a formal language.`,
      casual: `Hey! Tell me one cool thing about ${clean} vegetable in a cassual and friendly way, like talking to a friend.`,
    };

    return toneMap[tone] ?? toneMap["normal"];
  }

  // Generated fun fact
  async generateFacts(vegetable, tone = "normal") {
    if (!this.isReady()) {
      throw new Error("Model belum siap");
    }

    if (this.isGenerating) {
      throw new Error("Sedang memproses, harap tunggu");
    }

    this.isGenerating = true;

    try {
      const prompt = this._buildPrompt(vegetable, tone);

      const output = await this.generator(prompt, {
        max_new_tokens: TRANSFORMERS_CONFIG.maxNewTokens,
        temperature: TRANSFORMERS_CONFIG.temperature,
        top_p: TRANSFORMERS_CONFIG.topP,
        do_sample: TRANSFORMERS_CONFIG.doSample,
      });

      const text = output?.[0]?.generated_text??"";

      if (!text) throw new Error("Teks tidak dihasilkan");

      return text.trim();
    } finally {
      this.isGenerating = false;
    }
  }

  // TODO [Basic] Periksa apakah model sudah dimuat dan siap digunakan
  isReady() {
    return this.isModelLoaded && this.generator !== null;
  }
}

export default RootFactsService;
