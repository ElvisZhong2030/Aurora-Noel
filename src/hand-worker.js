// Loaded as a classic Blob worker so the Emscripten loader can use importScripts.
let detector;
self.onmessage = async ({ data }) => {
  try {
    if (data.kind === 'init') {
      // file: documents and their Blob workers can have distinct opaque origins.
      // The worker creates its own URLs for structured-cloned inline resources.
      const localUrl = asset => asset instanceof Blob ? URL.createObjectURL(asset) : asset;
      const { HandLandmarker } = await import(localUrl(data.sdk));
      detector = await HandLandmarker.createFromOptions({
        wasmLoaderPath: localUrl(data.files.wasmLoaderPath),
        wasmBinaryPath: localUrl(data.files.wasmBinaryPath),
      }, {
        baseOptions: { modelAssetBuffer: new Uint8Array(data.model), delegate: 'CPU' },
        runningMode: 'VIDEO',
        numHands: 1,
        minHandDetectionConfidence: 0.55,
        minHandPresenceConfidence: 0.6,
        minTrackingConfidence: 0.55,
      });
      self.postMessage({ kind: 'ready' });
    } else {
      const result = detector.detectForVideo(data.bitmap, data.time);
      self.postMessage({ kind: 'result', image: result.landmarks[0], world: result.worldLandmarks[0], time: data.time });
    }
  } catch (error) {
    self.postMessage({ kind: 'error', message: error.message || String(error) });
  } finally {
    data.bitmap?.close();
  }
};
