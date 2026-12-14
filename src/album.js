import * as THREE from 'three';
import { winterPostcards } from './postcards.js';

const DATABASE = 'aurora-christmas-album';
const STORE = 'photos';
// Initial azimuth, elevation and display scale of each winter print.
const printSlots = Array.from({length:8},(_,i)=>[
  i*2.399963+.53, (2.25+(i*7%9)*.6)*15/13.1 + (i===0 ? .32 : 0), .47
]);

function openAlbum() {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open(DATABASE, 2);
    request.onupgradeneeded = () => {
      const db = request.result;
      if (!db.objectStoreNames.contains(STORE)) db.createObjectStore(STORE, { keyPath: 'id' });
      db.createObjectStore('preferences');
    };
    request.onsuccess = () => {
      const db = request.result;
      db.onversionchange = () => db.close();
      resolve(db);
    };
    request.onerror = () => reject(request.error);
  });
}

async function seedPostcards(db) {
  const key = 'winter-prints-initialized';
  const initialized = await new Promise((resolve, reject) => {
    const read = db.transaction('preferences').objectStore('preferences').get(key);
    read.onsuccess = () => resolve(read.result);
    read.onerror = () => reject(read.error);
  });
  if (initialized) return;
  const postcards = await winterPostcards();
  // A second tab may finish seeding while these JPEGs are encoding.
  await new Promise((resolve, reject) => {
    const tx = db.transaction(['preferences', STORE], 'readwrite');
    const preferences = tx.objectStore('preferences');
    const read = preferences.get(key);
    read.onsuccess = () => {
      if (read.result) return;
      for (const row of postcards) tx.objectStore(STORE).put(row);
      preferences.put(true, key);
    };
    tx.oncomplete = resolve;
    tx.onabort = () => reject(tx.error);
  });
}

// Resolve only after the whole transaction commits, including quota checks.
function transaction(db, mode, operation) {
  return new Promise((resolve, reject) => {
    const tx = db.transaction(STORE, mode);
    const result = operation(tx.objectStore(STORE));
    tx.oncomplete = () => resolve(result?.result);
    tx.onabort = () => reject(tx.error ?? new Error('照片存储已中断。'));
    tx.onerror = () => reject(tx.error);
  });
}

async function assertImage(file) {
  const b = new Uint8Array(await file.slice(0, 12).arrayBuffer());
  const ascii = (a, n) => String.fromCharCode(...b.slice(a, a + n));
  const jpg = b[0] === 0xff && b[1] === 0xd8 && b[2] === 0xff;
  const png = b[0] === 0x89 && ascii(1, 3) === 'PNG' && b[4] === 13 && b[5] === 10;
  const webp = ascii(0, 4) === 'RIFF' && ascii(8, 4) === 'WEBP';
  if (!(jpg || png || webp)) throw new Error('请选择 JPG、PNG 或 WEBP 照片。');
}

// A dedicated linear HDR studio panorama. The long softboxes give polished
// bevels readable reflections even in the dark outdoor environment.
function makeFrameMaterials(renderer) {
  const w = 256, h = 128;
  const pixels = new Float32Array(w * h * 4);
  const lights = [
    [-1.75, 0.25, 0.15, 0.92, [5.4, 6.7, 7.8]],
    [1.05, 0.40, 0.48, 0.23, [7.5, 6.0, 3.8]],
    [2.90, -0.14, 0.08, 0.75, [3.1, 4.7, 5.5]],
    [0.05, 1.20, 1.80, 0.22, [2.3, 2.9, 3.1]],
  ];
  for (let y = 0; y < h; y++) {
    const lat = Math.PI * ((y + 0.5) / h - 0.5);
    for (let x = 0; x < w; x++) {
      const lon = 2 * Math.PI * ((x + 0.5) / w - 0.5);
      const i = 4 * (y * w + x);
      pixels.set([0.065, 0.085, 0.11, 1], i);
      for (const [cx, cy, sx, sy, rgb] of lights) {
        const dx = Math.atan2(Math.sin(lon - cx), Math.cos(lon - cx)) / sx;
        const dy = (lat - cy) / sy;
        const gain = Math.exp(-(dx ** 4 + dy ** 4));
        for (let c = 0; c < 3; c++) pixels[i + c] += gain * rgb[c];
      }
    }
  }
  const panorama = new THREE.DataTexture(pixels, w, h, THREE.RGBAFormat, THREE.FloatType);
  panorama.mapping = THREE.EquirectangularReflectionMapping;
  panorama.needsUpdate = true;
  const generator = new THREE.PMREMGenerator(renderer);
  const env = generator.fromEquirectangular(panorama);
  generator.dispose();
  panorama.dispose();

  const grain = new Uint8Array(128 * 64 * 4);
  for (let y = 0; y < 64; y++) {
    for (let x = 0; x < 128; x++) {
      const value = 180 + 40 * Math.sin(y * 13.37) + 16 * Math.sin(y * 1.73 + x * 0.13);
      grain.set([value, value, value, 255], (y * 128 + x) * 4);
    }
  }
  const roughnessMap = new THREE.DataTexture(grain, 128, 64);
  roughnessMap.wrapS = roughnessMap.wrapT = THREE.RepeatWrapping;
  roughnessMap.minFilter = THREE.LinearMipMapLinearFilter;
  roughnessMap.magFilter = THREE.LinearFilter;
  roughnessMap.generateMipmaps = true;
  roughnessMap.needsUpdate = true;
  const satin = new THREE.MeshStandardMaterial({
    color: 0xe2c99b, metalness: 1, roughness: 0.36, roughnessMap, envMap: env.texture,
  });
  const polish = new THREE.MeshStandardMaterial({
    color: 0xfdebc9, metalness: 1, roughness: 0.095, envMap: env.texture,
  });
  const backing = new THREE.MeshStandardMaterial({
    color: 0x292e34, metalness: .92, roughness: .3, envMap: env.texture, envMapIntensity: 1.7,
  });
  // Engraved six-arm snowflake on the reverse, visible halfway through the turn.
  const strokes = [];
  for (let arm = 0; arm < 6; arm++) {
    const angle = arm * Math.PI / 3, x = Math.sin(angle), y = Math.cos(angle);
    strokes.push(0, 0, 0, x*.135, y*.135, 0);
    for (const side of [-1, 1]) {
      strokes.push(x*.086, y*.086, 0, x*.114 + side*y*.036, y*.114 - side*x*.036, 0);
    }
  }
  const engraving = new THREE.BufferGeometry();
  engraving.setAttribute('position', new THREE.Float32BufferAttribute(strokes, 3));
  const ink = new THREE.LineBasicMaterial({color: 0xad9471, transparent: true, opacity: .75});
  return { satin, polish, backing, engraving, ink, dispose() {
    satin.dispose(); polish.dispose(); backing.dispose(); engraving.dispose(); ink.dispose();
    roughnessMap.dispose(); env.dispose();
  } };
}

// Sweep a stepped metal profile around a rectangular opening. Each segment
// has its own UV orientation so its brushing follows the mitred frame rails.
function frameGeometry(width, height, profile) {
  const positions = [], uvs = [], indices = [];
  const corner = (side, [border, z]) => [
    (side === 0 || side === 3 ? -1 : 1) * (width / 2 + border),
    (side < 2 ? -1 : 1) * (height / 2 + border), z,
  ];
  for (let k = 0; k < profile.length - 1; k++) {
    for (let j = 0; j < 4; j++) {
      const n = (j + 1) % 4;
      const i = positions.length / 3;
      positions.push(...corner(j, profile[k]), ...corner(n, profile[k]),
        ...corner(n, profile[k + 1]), ...corner(j, profile[k + 1]));
      const length = j % 2 ? height : width;
      uvs.push(0, 0, length, 0, length, 1, 0, 1);
      indices.push(i, i + 1, i + 2, i, i + 2, i + 3);
    }
  }
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geometry.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  geometry.setIndex(indices);
  geometry.computeVertexNormals();
  return geometry;
}

async function makePhoto(row, materials, renderer) {
  const url = URL.createObjectURL(row.blob);
  try {
    const image = new Image();
    image.src = url;
    await image.decode();
    const ratio = image.naturalWidth / image.naturalHeight;
    const width = Math.min(3.3, 2.85 * ratio), height = width / ratio;
    const maxSide = Math.min(2048, renderer.capabilities.maxTextureSize);
    const shrink = Math.min(1, maxSide / Math.max(image.naturalWidth, image.naturalHeight));
    let source = image;
    if (shrink < 1) {
      source = document.createElement('canvas');
      source.width = Math.max(1, Math.round(image.naturalWidth * shrink));
      source.height = Math.max(1, Math.round(image.naturalHeight * shrink));
      const ctx = source.getContext('2d');
      ctx.imageSmoothingQuality = 'high';
      ctx.drawImage(image, 0, 0, source.width, source.height);
    }
    const texture = new THREE.Texture(source);
    texture.colorSpace = THREE.SRGBColorSpace;
    texture.anisotropy = renderer.capabilities.getMaxAnisotropy();
    texture.needsUpdate = true;
    const material = new THREE.MeshBasicMaterial({ map: texture, toneMapped: false, fog: false });
    const picture = new THREE.Mesh(new THREE.PlaneGeometry(width, height), material);
    const satin = new THREE.Mesh(frameGeometry(width, height, [
      [0.128, -0.12], [0.151, -0.093], [0.151, 0.015], [0.127, 0.047], [0.045, 0.047],
    ]), materials.satin);
    const rim = new THREE.Mesh(frameGeometry(width, height, [
      [0.045, 0.047], [0.035, 0.065], [0.012, 0.067], [-0.006, 0.012],
    ]), materials.polish);
    const group = new THREE.Group();
    const pivot = new THREE.Group();
    const back = new THREE.Mesh(new THREE.BoxGeometry(width + .25, height + .25, .115), materials.backing);
    back.position.z = -.0625;
    const stamp = new THREE.LineSegments(materials.engraving, materials.ink);
    stamp.scale.setScalar(Math.min(width, height) / 1.159);
    stamp.position.z = -.122;
    pivot.add(picture, satin, rim, back, stamp);
    group.add(pivot);
    const home = new THREE.Vector3();
    return {
      id: row.id, name: row.name, url, group, home, width, height, placed: false,
      pivot, flipTime: 1, print: row.postcard ? row.order : null,
      homeRotation: new THREE.Quaternion(), focusOffset: new THREE.Vector3(),
      dispose() {
        group.removeFromParent();
        for (const mesh of [picture, satin, rim, back]) mesh.geometry.dispose();
        texture.dispose(); material.dispose(); URL.revokeObjectURL(url);
      },
    };
  } catch (error) {
    URL.revokeObjectURL(url);
    throw error;
  }
}

export function createAlbum(scene, renderer, camera) {
  let photos = [], materials, db, loaded = false, disposed = false;
  let hovered = null, aimed = null, held = null, handHeld = null, pinned = null, lastActive = null;
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
  let queue = Promise.resolve();
  const cursor = new THREE.Vector2(), handCursor = new THREE.Vector2(), ray = new THREE.Raycaster();
  const forward = new THREE.Vector3(), target = new THREE.Vector3(), screenOffset = new THREE.Vector3();
  const plane = new THREE.Plane(), hit = new THREE.Vector3(), local = new THREE.Vector3();
  const inverseRotation = new THREE.Quaternion(), tilt = new THREE.Quaternion();
  const tiltEuler = new THREE.Euler(), planeNormal = new THREE.Vector3();
  const rows = () => photos.map(({ id, name, url }) => ({ id, name, url }));

  function serialized(fn) {
    const result = queue.then(async () => {
      if (disposed) throw new Error('相册已关闭。');
      return fn();
    });
    queue = result.catch(() => {});
    return result;
  }
  function attach(photo) { scene.add(photo.group); photos.push(photo); }
  function create(row) {
    materials ??= makeFrameMaterials(renderer);
    return makePhoto(row, materials, renderer);
  }
  async function load() {
    if (loaded) return;
    db ??= await openAlbum();
    await seedPostcards(db);
    const saved = await transaction(db, 'readonly', store => store.getAll());
    saved.sort((a, b) => a.order - b.order || a.id.localeCompare(b.id));
    const restored = [];
    try {
      for (const row of saved) restored.push(await create(row));
    } catch (error) {
      restored.forEach(photo => photo.dispose());
      throw error;
    }
    restored.forEach(attach);
    loaded = true;
  }
  function aim(x, y, source = 'mouse') {
    if (!Number.isFinite(x) || !Number.isFinite(y)) return false;
    cursor.set(x, y);
    ray.setFromCamera(cursor, camera);
    let distance = Infinity, nearest = null;
    function consider(photo, center, scale, rotation) {
      planeNormal.set(0, 0, 1).applyQuaternion(rotation);
      plane.setFromNormalAndCoplanarPoint(planeNormal, center);
      if (!ray.ray.intersectPlane(plane, hit)) return;
      inverseRotation.copy(rotation).invert();
      local.copy(hit).sub(center).applyQuaternion(inverseRotation);
      if (Math.abs(local.x) > (photo.width / 2 + 0.15) * scale ||
          Math.abs(local.y) > (photo.height / 2 + 0.15) * scale) return;
      const d = hit.distanceToSquared(camera.position);
      if (d < distance) { distance = d; nearest = photo; }
    }
    for (const photo of photos) {
      if (!photo.placed) continue;
      consider(photo, photo.group.position, photo.group.scale.x, photo.group.quaternion);
      // Preserve hover while the actual frame travels away from the cursor.
      if (photo === hovered) consider(photo, photo.home, photo.homeScale, photo.homeRotation);
    }
    aimed = nearest;
    hovered = source === 'mouse' || source === 'pointer' ? nearest : null;
    return Boolean(nearest);
  }
  return {
    list: () => serialized(async () => { await load(); return rows(); }),
    add: files => serialized(async () => {
      await load();
      const records = [], prepared = [];
      const start = Date.now();
      try {
        for (const file of Array.from(files)) {
          await assertImage(file);
          const id = Array.from(crypto.getRandomValues(new Uint8Array(16)), byte => byte.toString(16).padStart(2, '0')).join('');
          const row = { id, name: file.name || '照片', blob: file, order: start + records.length / 1000 };
          prepared.push(await create(row));
          records.push(row);
        }
        await transaction(db, 'readwrite', store => { for (const row of records) store.add(row); });
      } catch (error) {
        prepared.forEach(photo => photo.dispose());
        throw error;
      }
      prepared.forEach(attach);
      return rows();
    }),
    remove: id => serialized(async () => {
      await load();
      await transaction(db, 'readwrite', store => store.delete(id));
      const photo = photos.find(p => p.id === id);
      if (photo) {
        if (aimed === photo) aimed = null;
        if (hovered === photo) hovered = null;
        if (held === photo) held = null;
        if (handHeld === photo) handHeld = null;
        if (pinned === photo) pinned = null;
        if (lastActive === photo) lastActive = null;
        photos = photos.filter(p => p !== photo);
        photo.dispose();
      }
      return rows();
    }),
    aim,
    tap() { pinned = aimed === pinned ? null : aimed; },
    grab() {
      if (!held) held = aimed;
      return Boolean(held);
    },
    grabNearest(x, y) {
      handCursor.set(x, y);
      if (!handHeld) {
        hovered = aimed = null;
        let best = Infinity;
        for (const photo of photos) {
          if (!photo.placed) continue;
          // Rank the visible orbit slots. A photo still flying back from a
          // previous selection should not win just because it is near the lens.
          const screen = local.copy(photo.home).project(camera);
          if (Math.abs(screen.x)>1 || Math.abs(screen.y)>1 || Math.abs(screen.z)>1) continue;
          const distance = photo.home.distanceToSquared(camera.position);
          if (distance < best) { best = distance; handHeld = photo; }
        }
      }
      return Boolean(handHeld);
    },
    release() { held = null; },
    releaseHand() { handHeld = null; },
    clearAim() { hovered = aimed = null; },
    update(time, dt, orbitAngle = time * .12) {
      const count = photos.length;
      if (!count) return;
      const tiers = Math.ceil(count / 12), perTier = Math.ceil(count / tiers);
      const tierScale = Math.min(1, 3.8 / tiers);
      const blend = 1 - Math.exp(-5.6 * dt), turnBlend = 1 - Math.exp(-9 * dt);
      const active = handHeld ?? held ?? pinned ?? hovered;
      if (active && active !== lastActive && !reducedMotion.matches) active.flipTime = 0;
      lastActive = active;
      const azimuth = Math.atan2(camera.position.x, camera.position.z);
      camera.getWorldDirection(forward);
      for (let i = 0; i < count; i++) {
        const photo = photos[i], tier = Math.floor(i / perTier);
        const tierCount = Math.min(perTier, count - tier * perTier);
        const print = photo.print === null ? null : printSlots[photo.print];
        const orbit = (i % perTier + 0.5 * tier) * 2 * Math.PI / tierCount + 0.38;
        const angle = (print?.[0] ?? orbit) + orbitAngle;
        const y = print?.[1] ?? (tiers === 1 ? 5.3 + Math.sin(angle * 2) * 0.65 : 3.1 + 8.4 * tier / Math.max(2, tiers - 1));
        const homeScale = tierScale * (print?.[2] ?? 1);
        photo.home.set(Math.sin(angle) * 8, y + .16*Math.sin(time*.92+i*1.3), Math.cos(angle) * 8);
        photo.homeScale = homeScale;
        tiltEuler.set(-0.035, 0.4 * Math.sin(angle - azimuth), 0.025 * Math.sin(angle + tier));
        photo.homeRotation.copy(camera.quaternion).multiply(tilt.setFromEuler(tiltEuler));
        const group = photo.group;
        if (!photo.placed) {
          group.position.copy(photo.home); group.scale.setScalar(homeScale);
          group.quaternion.copy(photo.homeRotation);
          photo.placed = true;
        }
        target.copy(photo.home);
        let scale = homeScale;
        if (photo === active) {
          scale *= 1.3;
          const tanHalfFov = Math.tan(THREE.MathUtils.degToRad(camera.fov / 2));
          // Fit portrait screens as well as wide windows, leaving breathing room.
          const distance = Math.max(5.4, scale * (photo.height + 0.3) / (1.12 * tanHalfFov),
            scale * (photo.width + 0.3) / (1.32 * tanHalfFov * camera.aspect));
          target.copy(camera.position).addScaledVector(forward, distance);
          target.add(screenOffset.set(.1, -.14, 0).applyQuaternion(camera.quaternion));
          if (photo === handHeld) {
            screenOffset.set(handCursor.x * 0.24 * distance * tanHalfFov * camera.aspect,
              handCursor.y * 0.24 * distance * tanHalfFov, 0).applyQuaternion(camera.quaternion);
            target.add(screenOffset);
          }
        }
        photo.focusOffset.lerp(target.sub(photo.home), blend);
        group.position.copy(photo.home).add(photo.focusOffset);
        group.scale.setScalar(THREE.MathUtils.lerp(group.scale.x, scale, blend));
        group.quaternion.slerp(photo === active ? camera.quaternion : photo.homeRotation, turnBlend);
        if (photo.flipTime < 1) {
          photo.flipTime = reducedMotion.matches ? 1 : Math.min(1, photo.flipTime + dt / .76);
          photo.pivot.rotation.y = photo.flipTime < 1
            ? 2 * Math.PI * THREE.MathUtils.smoothstep(photo.flipTime, 0, 1) : 0;
        }
      }
    },
    dispose() {
      disposed = true;
      // Finish any active decode / transaction before reclaiming shared resources.
      queue.finally(() => {
        photos.forEach(photo => photo.dispose()); photos = [];
        materials?.dispose(); db?.close();
      });
    },
  };
}
