import {christmasTracks, defaultPlaylist} from './music-tracks.js';

const recordings = import.meta.glob('./preloaded-music/*.{mp3,m4a,wav}', {
  eager: true,
  query: '?inline',
  import: 'default',
});

export const playlist = defaultPlaylist.map(song => {
  const prefix = './preloaded-music/' + song.filename + '.';
  const source = Object.keys(recordings).find(path => path.startsWith(prefix));
  return source ? {...song, recording: recordings[source]} : song;
}).filter(song => song.recording || song.album);

export const preloadedTracks = playlist.filter(song => Boolean(song.recording));
export const initialLocalTrack = preloadedTracks[0] ?? christmasTracks[0];
