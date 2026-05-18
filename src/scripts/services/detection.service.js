import * as tf from '@tensorflow/tfjs';
import "@tensorflow/tfjs-backend-webgpu";
import { MODEL_CONFIG } from '../config.js';
import { isWebGPUSupported, validateModelMetadata } from '../utils/index.js';

class DetectionService {
  constructor() {
    this.model = null;
    this.labels = [];
    this.imageSize = MODEL_CONFIG.imageSize;
    this.performanceStats = {
      operations: 0,
      totalTime: 0,
      averageTime: 0,
    };
  }

  async _initBackend() {
    if (isWebGPUSupported()) {
      console.log("✅ WebGPU terdeteksi, menggunakan WebGL untuk kompatibilitas video.");
    }

    try {
      await tf.setBackend('webgl');
      await tf.ready();
      console.log("Backend WebGL berhasil diinisialisasi.");
      return "webgl";
    } catch {
      await tf.setBackend('cpu');
      await tf.ready();
      console.warn("Fallback ke CPU.");
      return "cpu";
    }
  }

  async loadModel(onProgress) {
    if (onProgress) onProgress(5);

    const backend = await this._initBackend();
    console.log(`Backend yang digunakan: ${backend}`);

    if (onProgress) onProgress(10);

    const metaResponse = await fetch(MODEL_CONFIG.metadataPath);
    const metadata = await metaResponse.json();

    if (!validateModelMetadata(metadata)) {
      throw new Error("Metadata model tidak valid.");
    }

    this.labels = metadata.labels;
    this.imageSize = metadata.imageSize ?? MODEL_CONFIG.imageSize;

    if (onProgress) onProgress(25);

    this.model = await tf.loadLayersModel(MODEL_CONFIG.modelPath, {
      onProgress: (fraction) => {
        const progress = 25 + Math.round(fraction * 70);
        if (onProgress) onProgress(Math.min(progress, 95));
      },
    });

    await tf.ready();
    if (onProgress) onProgress(100);
    console.log(`✅ Model berhasil dimuat. Labels: ${this.labels.join(", ")}`);
  }

  async predict(imageElement) {
    if (!this.model || !imageElement) return null;

    const startTime = performance.now();

    const tensor = tf.tidy(() => {
      return tf.browser
        .fromPixels(imageElement)
        .resizeBilinear([this.imageSize, this.imageSize])
        .toFloat()
        .div(tf.scalar(255))
        .expandDims(0);
    });

    const predictionTensor = this.model.predict(tensor);
    const data = await predictionTensor.data();
    tensor.dispose();
    predictionTensor.dispose();

    let maxIndex = 0;
    let maxValue = data[0];
    for (let i = 1; i < data.length; i++) {
      if (data[i] > maxValue) {
        maxValue = data[i];
        maxIndex = i;
      }
    }

    const confidence = Math.round(maxValue * 100);
    const label = this.labels[maxIndex];

    const elapsed = performance.now() - startTime;
    this.performanceStats.operations++;
    this.performanceStats.totalTime += elapsed;
    this.performanceStats.averageTime =
      this.performanceStats.totalTime / this.performanceStats.operations;

    return {
      label,
      confidence,
      isValid: confidence > 0,
      allPredictions: Array.from(data).map((score, i) => ({
        label: this.labels[i],
        confidence: Math.round(score * 100),
      })),
    };
  }

  isReady() {
    return !!(this.model && this.labels.length > 0);
  }
}

export default DetectionService;