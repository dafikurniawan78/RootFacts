const APP_CONFIG = {
  detectionConfidenceThreshold: 70,
  analyzingDelay: 2000,
  factsGenerationDelay: 2000,
  detectionRetryInterval: 100,
};

const UI_CONFIG = {
  animationDuration: 300,
  fadeAnimation: "fadeIn 0.5s ease-out forwards",
  confidenceThresholds: {
    excellent: 90,
    good: 80,
  },
  factsCardOpacity: {
    loading: 0.6,
    normal: 1.0,
  },
};

const CAMERA_CONFIG = {
  defaultFPS: 30,
  minFPS: 15,
  maxFPS: 60,
  defaultConstraints: {
    video: {
      facingMode: "environment",
      width: { ideal: 640 },
      height: { ideal: 480 },
    },
    audio: false,
  }
};

const MODEL_CONFIG = {
  modelPath: "/model/model.json",
  metadataPath: "/model/metadata.json",
  imageSize: 224,
};

const TRANSFORMERS_CONFIG = {
  modelName: "Xenova/LaMini-Flan-T5-783M",
  maxNewTokens: 150,
  temperature: 0.9,
  topP: 0.9,
  doSample: true,
  dtype: "q4",
}

export {
  APP_CONFIG,
  UI_CONFIG,
  CAMERA_CONFIG,
  MODEL_CONFIG,
  TRANSFORMERS_CONFIG,
};
