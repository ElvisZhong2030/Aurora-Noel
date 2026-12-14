import {christmasTracks} from './music-tracks.js';

function localAudio(track) {
  const embedded = document.getElementById('music-' + track.id);
  if (!embedded) return new URL('./music/' + track.id + '.wav', document.baseURI).href;
  const data = embedded.textContent;
  const bytes = typeof Uint8Array.fromBase64 === 'function'
    ? Uint8Array.fromBase64(data)
    : Uint8Array.from(atob(data), char => char.charCodeAt(0));
  return URL.createObjectURL(new Blob([bytes], {type: 'audio/wav'}));
}

export function createMusic(notify, onError = () => {}) {
  let ctx, analyser, freq, media, objectUrl;
  let index = 0, track = christmasTracks[0], playing = false, loading = false, request = 0, level = 0;
  const send = () => notify({...track, playing, loading});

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
        select(index).catch(onError);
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

  async function select(nextIndex) {
    init();
    index = nextIndex;
    const next = christmasTracks[index];
    if (track !== next || !media.hasAttribute('src') || media.error) load(next, localAudio(next));
    return play();
  }

  return {
    async toggle() {
      if (playing || loading) {
        request++;
        media.pause();
        playing = loading = false;
        send();
        return;
      }
      if (track.id) return select(index);
      try {
        return await play(8500);
      } catch {
        return select(index);
      }
    },
    async choose(id) {
      const next = christmasTracks.findIndex(song => song.id === id);
      if (next === -1) return;
      if (track.id === id && (playing || loading)) return this.toggle();
      return select(next);
    },
    next() { return select((index + 1) % christmasTracks.length); },
    async url(value) {
      const link = new URL(value);
      if (!['http:', 'https:'].includes(link.protocol)) throw new Error('请输入 HTTP 或 HTTPS 音频地址');
      init();
      load({id: null, title: '外链音乐', english: link.hostname}, link.href);
      try {
        return await play(8500);
      } catch {
        return (await select(index)) ? false : null;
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
      media.pause();
      media.removeAttribute('src');
      media.load();
      if (objectUrl) URL.revokeObjectURL(objectUrl);
      ctx.close();
    },
  };
}
