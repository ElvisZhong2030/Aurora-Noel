import { copyFile, mkdir, readFile } from 'node:fs/promises';
import { createHash } from 'node:crypto';

const publicDir = new URL('../public/hands/', import.meta.url);
const sdkDir = new URL('../node_modules/@mediapipe/tasks-vision/', import.meta.url);
await mkdir(publicDir, { recursive: true });

// The versioned Google model is shipped in the source archive.
const model = await readFile(new URL('hand_landmarker.task', publicDir));
const digest = createHash('sha256').update(model).digest('hex');
if (digest !== 'fbc2a30080c3c557093b5ddfc334698132eb341044ccee322ccf8bcf3607cde1') {
  throw new Error('Incomplete or changed hand_landmarker.task. Restore the model from the source archive.');
}
for (const path of [
  'vision_bundle.mjs',
  'wasm/vision_wasm_internal.js',
  'wasm/vision_wasm_internal.wasm',
  'wasm/vision_wasm_nosimd_internal.js',
  'wasm/vision_wasm_nosimd_internal.wasm',
]) {
  await copyFile(new URL(path, sdkDir), new URL(path.split('/').at(-1), publicDir));
}
