import { CAMERA_CONFIG } from "../config.js";
import { getCameraErrorMessage } from "../utils/index.js";

class CameraService {
  constructor() {
    this.stream = null;
    this.video = null;
    this.canvas = null;
    this.fps = CAMERA_CONFIG.defaultFPS;
    this._frameInterval = 1000 / this.fps;
    this._lastFrameTime = 0;
  }

  // TODO [Basic] inisiasi elemen video dan canvas
  initializeElements(videoId, canvasId) {
    this.video = document.getElementById(videoId);
    this.canvas = document.getElementById(canvasId);
  }

  // TODO [Basic] Tambahkan konfigurasi kamera untuk mendapatkan daftar perangkat input video
  async loadCameras(cameraSelect) {
    try{
      const devices = await navigator.mediaDevices.enumerateDevices();
      const videoDevices = devices.filter((d) => d.kind === "videoinput");

      cameraSelect.innerHTML = "";
      if (videoDevices.length === 0) {
        cameraSelect.innerHTML = '<option value="default">Kamera Belakang</option>';
        return;
      }

      videoDevices.forEach((device, index) => {
        const option = document.createElement("option");
        option.value = device.deviceId;
        option.text = device.label || `Kamera ${index + 1}`;
        cameraSelect.appendChild(option);
      });
    } catch (error) {
      console.error("Gagal memuat daftar kamera:", error);
    }
  }
  
  // TODO [Basic] Dapatkan constraints kamera berdasarkan konfigurasi dan kamera yang dipilih
  _getConstrains(selectedDeviceId) {
    const base = { ...CAMERA_CONFIG.defaultConstraints };
    if (selectedDeviceId && selectedDeviceId !== "default" && selectedDeviceId !== "front") {
      base.video = {
        deviceId: { exact: selectedDeviceId },
        width: { ideal: 640 },
        height: { ideal: 480 },
      };
    } else if (selectedDeviceId === "front") {
      base.video = {
        facingMode: "user",
        width: { ideal: 640 },
        height: { ideal: 480 },
      };
    }
    return base;
  }

  // TODO [Basic] Memulai kamera dengan perangkat yang dipilih dan menampilkan pada elemen video
  async startCamera(videoId, canvasId, cameraSelect) {
    this.initializeElements(videoId, canvasId);

    const selectedDeviceId = cameraSelect?.value ?? "default";
    const constraints = this._getConstrains(selectedDeviceId);

    try {
      this.stream = await navigator.mediaDevices.getUserMedia(constraints);
      this.video.srcObject = this.stream;

      await new Promise((resolve) => {
        this.video.onloadedmetadata = () => resolve();
      });

      await this.loadCameras(cameraSelect);
      return true;
    } catch (error) {
      const message = getCameraErrorMessage(error);
      throw new Error(message);
    }
  }

  // TODO [Basic] Menghentikan siaran kamera dan membersihkan sumber daya
  stopCamera() {
    if (this.stream) {
      this.stream.getTracks().forEach((track) => track.stop());
      this.stream = null;
    }
    if (this.video) {
      this.video.srcObject = null;
    }
  }

  // TODO [Skilled] Implementasikan metode untuk mengatur FPS kamera
  setFPS(fps) {
    this.fps = fps;
    this._frameInterval = 1000 / fps;
  }

  shouldProcessFrame(now) {
    if (now - this._lastFrameTime >= this._frameInterval) {
      this._lastFrameTime = now;
      return true;
    }
    return false;
  }

  // TODO [Basic] Periksa apakah kamera sedang aktif
  isActive() {
    return !!(this.stream && this.stream.active);
  }
}

export default CameraService;
