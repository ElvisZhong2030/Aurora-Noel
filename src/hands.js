import workerSource from './hand-worker.js?raw';
import { createGestureFilter } from './hand-gestures.js';

const assets = {
  sdk: ['vision_bundle.mjs', 'text/javascript'],
  loader: ['vision_wasm_nosimd_internal.js', 'text/javascript'],
  wasm: ['vision_wasm_nosimd_internal.wasm', 'application/wasm'],
  simdLoader: ['vision_wasm_internal.js', 'text/javascript'],
  simdWasm: ['vision_wasm_internal.wasm', 'application/wasm'],
  model: ['hand_landmarker.task', 'application/octet-stream'],
};

function cameraError(error) {
  const messages = {
    NotAllowedError: '摄像头权限未开启，请在浏览器中允许访问。',
    NotFoundError: '未找到摄像头，请连接设备后重试。',
    NotReadableError: '摄像头正被占用，关闭其他摄像应用后重试。',
  };
  if (error.name === 'AbortError') return error;
  return new Error(messages[error.name] || error.message || '摄像头连接失败。');
}

function assetUrl(key, urls) {
  const [filename, type] = assets[key];
  const embedded = document.getElementById('hands-' + key);
  if (!embedded) return new URL('./hands/' + filename, document.baseURI).href;
  const base64 = embedded.textContent.trim();
  const bytes = typeof Uint8Array.fromBase64 === 'function'
    ? Uint8Array.fromBase64(base64)
    : Uint8Array.from(atob(base64), char => char.charCodeAt(0));
  const url = URL.createObjectURL(new Blob([bytes], { type }));
  urls.push(url);
  return url;
}

async function createDetector(resources, signal) {
  const workerUrl = URL.createObjectURL(new Blob([workerSource], { type: 'text/javascript' }));
  let worker;
  if (typeof OffscreenCanvas !== 'undefined' && typeof createImageBitmap === 'function') {
    try {
      worker = new Worker(workerUrl);
      const forWorker = async url => url.startsWith('blob:') ? (await fetch(url, { signal })).blob() : url;
      const [sdk, wasmLoaderPath, wasmBinaryPath] = await Promise.all([
        forWorker(resources.sdk), forWorker(resources.files.wasmLoaderPath), forWorker(resources.files.wasmBinaryPath),
      ]);
      await new Promise((resolve, reject) => {
        const abort = () => reject(new DOMException('已关闭手势', 'AbortError'));
        const finish = callback => value => {
          signal.removeEventListener('abort', onAbort);
          callback(value);
        };
        const onAbort = finish(abort);
        worker.onerror = finish(e => reject(new Error(e.message)));
        worker.onmessage = finish(({ data }) => {
          if (data.kind === 'ready') resolve();
          else reject(new Error(data.message));
        });
        signal.addEventListener('abort', onAbort, { once: true });
        if (signal.aborted) onAbort();
        else worker.postMessage({ kind: 'init', sdk, files: { wasmLoaderPath, wasmBinaryPath }, model: resources.model });
      });
      let rejectFrame;
      return {
        async detect(video, time) {
          const bitmap = await createImageBitmap(video);
          if (signal.aborted) {
            bitmap.close();
            throw new DOMException('已关闭手势', 'AbortError');
          }
          return new Promise((resolve, reject) => {
            rejectFrame = reject;
            worker.onmessage = ({ data }) => data.kind === 'result' ? resolve(data) : reject(new Error(data.message));
            worker.onerror = event => reject(new Error(event.message));
            worker.postMessage({ kind: 'frame', bitmap, time }, [bitmap]);
          });
        },
        close() {
          worker.terminate();
          rejectFrame?.(new DOMException('已关闭手势', 'AbortError'));
        },
      };
    } catch (error) {
      worker?.terminate();
      if (signal.aborted) throw error;
      // Some browsers support OffscreenCanvas but cannot create the worker GL context.
    } finally {
      URL.revokeObjectURL(workerUrl);
    }
  } else URL.revokeObjectURL(workerUrl);

  const { HandLandmarker } = await import(/* @vite-ignore */ resources.sdk);
  const detector = await HandLandmarker.createFromOptions(resources.files, {
    baseOptions: { modelAssetBuffer: new Uint8Array(resources.model), delegate: 'CPU' },
    runningMode: 'VIDEO', numHands: 1, minHandDetectionConfidence: 0.55,
    minHandPresenceConfidence: 0.6, minTrackingConfidence: 0.55,
  });
  return {
    detect(video, time) {
      const result = detector.detectForVideo(video, time);
      return { image: result.landmarks[0], world: result.worldLandmarks[0] };
    },
    close: () => detector.close(),
  };
}

export async function startHands(video, { onFrame, onStatus = () => {}, onError = () => {}, signal }) {
  if (!navigator.mediaDevices?.getUserMedia) {
    throw new Error('摄像头需要安全上下文。请用 Chrome 或 Edge 打开离线文件，或使用 HTTPS / localhost。');
  }
  const session = new AbortController();
  const urls = [];
  const interpret = createGestureFilter();
  let stream, detector, raf = 0, stopped = false, lastStatus;

  function status(value) {
    if (value === lastStatus) return;
    lastStatus = value;
    onStatus(value);
  }
  function stop() {
    if (stopped) return;
    stopped = true;
    session.abort();
    signal?.removeEventListener('abort', stop);
    cancelAnimationFrame(raf);
    detector?.close();
    stream?.getTracks().forEach(track => track.stop());
    if (stream && video.srcObject === stream) video.srcObject = null;
    urls.forEach(url => URL.revokeObjectURL(url));
    onFrame({ visible: false, x: 0.5, y: 0.5, pinched: false, palm: false, fist: false });
  }
  function assertActive() {
    if (stopped || signal?.aborted) throw new DOMException('已关闭手势', 'AbortError');
  }
  function fail(error) {
    if (stopped) return;
    stop();
    onError(cameraError(error));
  }
  signal?.addEventListener('abort', stop, { once: true });
  try {
    assertActive();
    status('等待摄像头授权');
    stream = await navigator.mediaDevices.getUserMedia({
      video: { facingMode: 'user', width: { ideal: 640 }, height: { ideal: 480 }, frameRate: { ideal: 30 } },
      audio: false,
    });
    if (stopped) stream.getTracks().forEach(track => track.stop());
    assertActive();
    stream.getVideoTracks()[0].addEventListener('ended', () => fail(new Error('摄像头已断开，请重新连接。')), { once: true });
    video.muted = true;
    video.playsInline = true;
    video.srcObject = stream;
    await video.play();
    assertActive();
    status('载入本地手势模型');
    const sdk = assetUrl('sdk', urls);
    const response = await fetch(assetUrl('model', urls), { signal: session.signal });
    if (!response.ok) throw new Error('本地手势模型读取失败。');
    const model = await response.arrayBuffer();
    assertActive();
    const loadDetector = simd => createDetector({ sdk, model, files: {
      wasmLoaderPath: assetUrl(simd ? 'simdLoader' : 'loader', urls),
      wasmBinaryPath: assetUrl(simd ? 'simdWasm' : 'wasm', urls),
    } }, session.signal);
    // The same v128 feature probe used by this version of MediaPipe.
    const simdAvailable = WebAssembly.validate(Uint8Array.of(
      0,97,115,109,1,0,0,0,1,5,1,96,0,1,123,3,2,1,0,10,10,1,8,0,65,0,253,15,253,98,11
    ));
    if (simdAvailable) {
      try { detector = await loadDetector(true); }
      catch (error) { if (session.signal.aborted) throw error; }
    }
    detector ??= await loadDetector(false);
    if (stopped) detector.close();
    assertActive();
    status('等待手掌进入画面');

    let previousFrame = -1, busy = false, motionStatus = '', motionStatusUntil = 0;
    async function loop(now) {
      if (stopped) return;
      raf = requestAnimationFrame(loop);
      if (busy || document.hidden || video.readyState < 2) return;
      // currentTime can advance between camera frames. Use the decoded frame
      // counter when available, including while the preview panel is folded.
      const frame = video.getVideoPlaybackQuality?.().totalVideoFrames || video.currentTime;
      if (frame === previousFrame) return;
      previousFrame = frame;
      busy = true;
      try {
        const { image, world } = await detector.detect(video, now);
        if (stopped) return;
        const state = interpret(image, world, now, video.videoWidth / video.videoHeight);
        const selected=onFrame(state);
        if (state.dropGift || state.sweepRadians) {
          motionStatus = state.dropGift ? '下挥 · 礼盒已落下' :
            state.sweepRadians > 0 ? '右扫 · 向右拨转' : '左扫 · 向左拨转';
          motionStatusUntil = now + 650;
        } else if (!state.visible || state.pinched || state.fist) motionStatusUntil = 0;
        status(!state.visible ? '等待手掌进入画面' : state.fist ? '握拳 · 星光回位' :
          state.pinched ? (selected ? '捏合 · 已选中照片' : '捏合 · 等待相框') : now < motionStatusUntil ? motionStatus :
          state.palm ? '张掌 · 星光绽放' :
          state.steering ? '移动手掌 · 旋转圣诞树' : '跟踪手掌');
      } catch (error) { fail(error); } finally { busy = false; }
    }
    raf = requestAnimationFrame(loop);
    return stop;
  } catch (error) {
    stop();
    throw cameraError(error);
  }
}
