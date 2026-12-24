import {christmasTracks} from './music-tracks.js';
import {initialLocalTrack, preloadedTracks} from './preloaded-music.js';

function localAudio(track) {
  const embedded = track.recording ? null : document.getElementById('music-' + track.id);
  if (!track.recording && !embedded) return new URL('./music/' + track.id + '.wav', document.baseURI).href;
  const data = track.recording ? track.recording.slice(track.recording.indexOf(',') + 1) : embedded.textContent;
  const type = track.recording ? track.recording.slice(5, track.recording.indexOf(';')) : 'audio/wav';
  const bytes = typeof Uint8Array.fromBase64 === 'function'
    ? Uint8Array.fromBase64(data)
    : Uint8Array.from(atob(data), char => char.charCodeAt(0));
  return URL.createObjectURL(new Blob([bytes], {type}));
}

export function createMusic(notify, onError = () => {}) {
  let ctx, analyser, freq, media, objectUrl;
  let selected = initialLocalTrack, track = selected;
  let playing = false, loading = false, request = 0, level = 0;
  const catalog = [...preloadedTracks, ...christmasTracks];
  const describe = ({id, title, english, artist, recording, imported}) =>
    ({id, title, english, artist, imported, preloaded: Boolean(recording)});
  const send = () => notify({...describe(track), playing, loading});

  function init() {
    if (ctx) return;
    ctx = new AudioContext();
    analyser = ctx.createAnalyser();
    analyser.fftSize = 512;
    analyser.smoothingTimeConstant = .72;
    freq = new Uint8Array(analyser.frequencyBinCount);
    media = new Audio();
    media.crossOrigin = 'anonymous';
    media.onended = () => {
      if (!media.ended) return;
      playing = loading = false;
      send();
    };
    const gain = ctx.createGain();
    gain.gain.value = .34;
    ctx.createMediaElementSource(media).connect(gain);
    gain.connect(analyser);
    analyser.connect(ctx.destination);
    media.onerror = () => {
      if (!playing || !media.error) return;
      if (track.imported) {
        onError(new Error('导入的音频播放中断，已切回歌单。'));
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
    media.loop = song.filename !== 'santa-tell-me';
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
          timer = setTimeout(() => reject(new Error('音频加载超时')), timeoutMs);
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
      if (!track.imported) return select(selected);
      try {
        return await play(8500);
      } catch {
        return select(selected);
      }
    },
    async choose(id) {
      const next = catalog.find(song => song.id === id);
      if (!next) return;
      if (track.id === id && (playing || loading)) return this.toggle();
      return select(next);
    },
    async importFile(file) {
      init();
      const resume = playing || loading;
      const title = file.name.replace(/\.[^.]+$/, '') || file.name;
      load({id: null, title, imported: true}, URL.createObjectURL(file));
      try {
        return await play(8500);
      } catch {
        load(selected, localAudio(selected));
        send();
        if (resume) await play().catch(onError);
        throw new Error('无法播放此音频，请换一个可播放的文件。');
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
      request++;
      if (!media) return;
      media.onerror = null;
      media.onended = null;
      media.pause();
      media.removeAttribute('src');
      media.load();
      if (objectUrl) URL.revokeObjectURL(objectUrl);
      ctx.close();
    },
  };
}
