import {christmasTracks} from './music-tracks.js';
import {initialLocalTrack, preloadedTracks} from './preloaded-music.js';
import {canPlayFile, deleteMusicTrack, readMusicLibrary, saveMusicTracks} from './music-library.js';

function localAudio(track) {
  if (track.file) return URL.createObjectURL(track.file);
  const embedded = track.recording ? null : document.getElementById('music-' + track.id);
  if (!track.recording && !embedded) return new URL('./music/' + track.id + '.wav', document.baseURI).href;
  const data = track.recording ? track.recording.slice(track.recording.indexOf(',') + 1) : embedded.textContent;
  const type = track.recording ? track.recording.slice(5, track.recording.indexOf(';')) : 'audio/wav';
  const bytes = typeof Uint8Array.fromBase64 === 'function'
    ? Uint8Array.fromBase64(data)
    : Uint8Array.from(atob(data), char => char.charCodeAt(0));
  return URL.createObjectURL(new Blob([bytes], {type}));
}

export function createMusic(notify, onError = () => {}, onLibraryChange = () => {}) {
  let ctx, analyser, freq, media, objectUrl;
  let selected = initialLocalTrack, track = selected;
  let imported = [], disposed = false, playing = false, loading = false, request = 0, level = 0;
  const catalog = () => [...preloadedTracks, ...christmasTracks, ...imported];
  const describe = ({id, title, english, artist, file, recording}) =>
    ({id, title, english, artist, imported: Boolean(file), preloaded: Boolean(recording)});
  const send = () => notify({...describe(track), playing, loading});
  const sendLibrary = () => {
    if (!disposed) onLibraryChange(imported.map(describe));
  };
  const restore = readMusicLibrary().then(tracks => {
    imported = tracks.sort((a, b) => a.added - b.added);
    sendLibrary();
  }).catch(() => {});

  function init() {
    if (ctx) return;
    ctx = new AudioContext();
    analyser = ctx.createAnalyser();
    analyser.fftSize = 512;
    analyser.smoothingTimeConstant = .72;
    freq = new Uint8Array(analyser.frequencyBinCount);
    media = new Audio();
    media.crossOrigin = 'anonymous';
    media.loop = true;
    const gain = ctx.createGain();
    gain.gain.value = .34;
    ctx.createMediaElementSource(media).connect(gain);
    gain.connect(analyser);
    analyser.connect(ctx.destination);
    media.onerror = () => {
      if (!playing || !media.error) return;
      if (!track.id) {
        select(selected).catch(onError);
      } else {
        playing = false;
        send();
        onError(new Error('曲目播放中断，请重新选择。'));
      }
    };
  }

  function load(song, src) {
    media.pause();
    media.src = src;
    if (objectUrl) URL.revokeObjectURL(objectUrl);
    objectUrl = src.startsWith('blob:') ? src : null;
    track = song;
  }

  async function play(timeoutMs = 0) {
    const ticket = ++request;
    loading = true;
    playing = false;
    send();
    let timer;
    try {
      const started = Promise.all([ctx.resume(), media.play()]);
      if (timeoutMs) {
        const timeout = new Promise((_, reject) => {
          timer = setTimeout(() => reject(new Error('连接超时')), timeoutMs);
        });
        await Promise.race([started, timeout]);
      } else {
        await started;
      }
      if (ticket !== request) return null;
      playing = true;
      return true;
    } catch (error) {
      if (ticket !== request) return null;
      media.pause();
      throw error;
    } finally {
      clearTimeout(timer);
      if (ticket === request) {
        loading = false;
        send();
      }
    }
  }

  async function select(next) {
    init();
    selected = next;
    if (track !== next || !media.hasAttribute('src') || media.error) load(next, localAudio(next));
    return play();
  }

  function pause() {
    request++;
    media.pause();
    playing = loading = false;
  }

  return {
    stop() {
      if (!playing && !loading) return;
      pause();
      send();
    },
    async toggle() {
      if (playing || loading) {
        pause();
        send();
        return;
      }
      if (track.id) return select(selected);
      try {
        return await play(8500);
      } catch {
        return select(selected);
      }
    },
    async choose(id) {
      const next = catalog().find(song => song.id === id);
      if (!next) return;
      if (track.id === id && (playing || loading)) return this.toggle();
      return select(next);
    },
    next() {
      const songs = catalog();
      return select(songs[(songs.indexOf(selected) + 1) % songs.length]);
    },
    async importFiles(files) {
      const supported = await Promise.all(files.map(canPlayFile));
      const added = Date.now();
      const tracks = files.flatMap((file, index) => supported[index] ? [{
        id: 'import-' + Array.from(crypto.getRandomValues(new Uint8Array(16)), n => n.toString(16).padStart(2, '0')).join(''),
        title: file.name.replace(/\.[^.]+$/, '') || file.name,
        english: '',
        file,
        added: added + index / 1000,
      }] : []);
      await restore;
      if (disposed || !tracks.length) return {count: 0, skipped: files.length};
      const saved = await saveMusicTracks(tracks).then(() => true, () => false);
      imported = [...imported, ...tracks.map(song => ({...song, temporary: !saved}))];
      sendLibrary();
      return {count: tracks.length, skipped: files.length - tracks.length, saved};
    },
    async removeImport(id) {
      const song = imported.find(entry => entry.id === id);
      if (!song) return;
      if (!song.temporary) await deleteMusicTrack(id);
      imported = imported.filter(song => song.id !== id);
      if (selected.id === id) selected = initialLocalTrack;
      if (track.id === id) {
        pause();
        media.removeAttribute('src');
        media.load();
        if (objectUrl) URL.revokeObjectURL(objectUrl);
        objectUrl = null;
        track = selected;
        send();
      }
      sendLibrary();
    },
    async url(value) {
      const link = new URL(value);
      if (!['http:', 'https:'].includes(link.protocol)) throw new Error('请输入 HTTP 或 HTTPS 音频地址');
      init();
      load({id: null, title: '外链音乐', english: link.hostname}, link.href);
      try {
        return await play(8500);
      } catch {
        return (await select(selected)) ? false : null;
      }
    },
    sample() {
      if (!analyser || !playing) {
        level *= .91;
        return level;
      }
      analyser.getByteFrequencyData(freq);
      let sum = 0;
      for (let i = 1; i < 35; i++) sum += freq[i];
      level += .18 * (Math.min(1, sum / 34 / 135) - level);
      return level;
    },
    dispose() {
      disposed = true;
      request++;
      if (!media) return;
      media.onerror = null;
      media.pause();
      media.removeAttribute('src');
      media.load();
      if (objectUrl) URL.revokeObjectURL(objectUrl);
      ctx.close();
    },
  };
}
