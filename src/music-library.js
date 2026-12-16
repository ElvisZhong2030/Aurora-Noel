const storeName = 'tracks';

async function access(mode, operation) {
  const database = await new Promise((resolve, reject) => {
    const request = indexedDB.open('aurora-music-library', 1);
    request.onupgradeneeded = () => request.result.createObjectStore(storeName, {keyPath: 'id'});
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
  try {
    return await new Promise((resolve, reject) => {
      const transaction = database.transaction(storeName, mode);
      const result = operation(transaction.objectStore(storeName));
      transaction.oncomplete = () => resolve(result?.result);
      transaction.onabort = () => reject(transaction.error);
    });
  } finally {
    database.close();
  }
}

export function readMusicLibrary() {
  return access('readonly', store => store.getAll());
}

export function saveMusicTracks(tracks) {
  return access('readwrite', store => { for (const track of tracks) store.add(track); });
}

export function deleteMusicTrack(id) {
  return access('readwrite', store => store.delete(id));
}

export async function canPlayFile(file) {
  if (!file.size || (!file.type.startsWith('audio/') && !/\.(mp3|m4a|aac|wav|ogg|opus|flac|webm)$/i.test(file.name))) {
    return false;
  }
  const probe = document.createElement('audio');
  const url = URL.createObjectURL(file);
  try {
    return await new Promise(resolve => {
      const timer = setTimeout(() => resolve(false), 8000);
      probe.onloadedmetadata = () => { clearTimeout(timer); resolve(Number.isFinite(probe.duration) && probe.duration > 0); };
      probe.onerror = () => { clearTimeout(timer); resolve(false); };
      probe.preload = 'metadata';
      probe.src = url;
    });
  } finally {
    probe.onloadedmetadata = probe.onerror = null;
    probe.removeAttribute('src');
    probe.load();
    URL.revokeObjectURL(url);
  }
}
