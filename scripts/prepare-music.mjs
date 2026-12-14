import {mkdir, writeFile} from 'node:fs/promises';
import {christmasTracks} from '../src/music-tracks.js';

// Original piano and bell arrangements of the traditional melodies.
// Bars contain a chord followed by notes, with optional lengths in beats.
const scores = {
  'silent-night': {
    bpm: 82, meter: 3,
    bars: [
      ['C', 'G4:1.5 A4:.5 G4'], ['C', 'E4:3'],
      ['C', 'G4:1.5 A4:.5 G4'], ['C', 'E4:3'],
      ['G7', 'D5:2 D5'], ['G7', 'B4:3'],
      ['C', 'C5:2 C5'], ['C', 'G4:3'],
      ['F', 'A4:2 A4'], ['F', 'C5:1.5 B4:.5 A4'],
      ['C', 'G4:1.5 A4:.5 G4'], ['C', 'E4:3'],
      ['F', 'A4:2 A4'], ['F', 'C5:1.5 B4:.5 A4'],
      ['C', 'G4:1.5 A4:.5 G4'], ['C', 'E4:3'],
      ['G7', 'D5:2 D5'], ['G7', 'F5:1.5 D5:.5 B4'],
      ['C', 'C5:3'], ['Am', 'E5:3'],
      ['C', 'C5 G4 E4'], ['G7', 'G4:1.5 F4:.5 D4'], ['C', 'C4:3'],
    ],
  },
  'jingle-bells': {
    bpm: 113, meter: 4,
    bars: [
      ['C', 'G4 E4 D4 C4'], ['C', 'G4:3 G4'],
      ['C', 'G4 E4 D4 C4'], ['F', 'A4:3 A4'],
      ['F', 'A4 F4 E4 D4'], ['G7', 'B4:3 G4'],
      ['G7', 'G4 G4 A4 D4'], ['C', 'E4:4'],
      ['C', 'E4 E4 E4:2'], ['C', 'E4 E4 E4:2'],
      ['C', 'E4 G4 C4 D4'], ['C', 'E4:4'],
      ['F', 'F4 F4 F4 F4'], ['C', 'F4 E4 E4 E4:.5 E4:.5'],
      ['G7', 'E4 D4 D4 E4'], ['G7', 'D4:2 G4:2'],
      ['C', 'E4 E4 E4:2'], ['C', 'E4 E4 E4:2'],
      ['C', 'E4 G4 C4 D4'], ['C', 'E4:4'],
      ['F', 'F4 F4 F4 F4'], ['C', 'F4 E4 E4 E4:.5 E4:.5'],
      ['G7', 'G4 G4 F4 D4'], ['C', 'C4:4'],
    ],
  },
  'merry-christmas': {
    bpm: 105, meter: 3,
    bars: [
      ['C', '-:2 G4'], ['C', 'C5 C5:.5 D5:.5 C5:.5 B4:.5'], ['F', 'A4:2 A4'],
      ['D7', 'D5 D5:.5 E5:.5 D5:.5 C5:.5'], ['G7', 'B4:2 G4'],
      ['E7', 'E5 E5:.5 F5:.5 E5:.5 D5:.5'], ['Am', 'C5:2 A4'],
      ['F', 'G4:.5 G4:.5 A4 D5'], ['C', 'B4 C5:2'],
      ['C', 'G4 C5:2'], ['C', 'C5 C5:2'], ['G7', 'B4:2 B4'],
      ['C', 'C5 B4 A4'], ['G7', 'G4:2 D5'], ['Am', 'E5 D5 C5'],
      ['C', 'G5 G4:.5 G4:.5 G4'], ['F', 'A4 D5:2'], ['G7', 'B4:2 C5'], ['C', 'C5:3'],
    ],
    repeat: true,
  },
  'christmas-tree': {
    bpm: 102, meter: 3,
    bars: [
      ['C', '-:2 G4'], ['C', 'C5:1.5 C5:.5 C5'], ['C', 'D5 E5:1.5 E5:.5'],
      ['G7', 'E5 D5:.5 E5:.5 F5'], ['C', 'B4 D5 C5'],
      ['C', 'G4:3'], ['C', 'C5:1.5 C5:.5 C5'], ['C', 'D5 E5:1.5 E5:.5'],
      ['G7', 'E5 D5:.5 E5:.5 F5'], ['C', 'B4 D5 C5'],
      ['C', 'G5:1.5 G5:.5 E5'], ['Am', 'A5:1.5 G5:.5 G5'],
      ['F', 'F5:1.5 F5:.5 F5'], ['G7', 'F5 E5:1.5 D5:.5'],
      ['C', 'G4:3'], ['C', 'C5:1.5 C5:.5 C5'], ['C', 'D5 E5:1.5 E5:.5'],
      ['G7', 'E5 D5:.5 E5:.5 F5'], ['C', 'B4 D5 C5:1'],
    ],
    repeat: true,
  },
};

const chords = {
  C: [36, 55, 60, 64], Am: [45, 52, 57, 60], F: [41, 53, 57, 60],
  G7: [43, 53, 59, 62], D7: [38, 54, 57, 60], E7: [40, 56, 59, 62],
};
const pitch = {C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11};
const rate = 24000;
const tau = 2 * Math.PI;
const timbres = {
  piano: [[1, 1, 1], [2.001, .43, 1.6], [3.005, .20, 2.6], [4.013, .12, 4], [5.028, .065, 6], [6.046, .035, 9]],
  bell: [[1, 1, 1.7], [2.007, .21, 3], [2.77, .15, 4], [4.04, .13, 6.5]],
};
const tones = new Map();

function tone(instrument, midi) {
  const key = instrument + midi;
  if (tones.has(key)) return tones.get(key);
  const piano = instrument === 'piano';
  const hz = 440 * 2 ** ((midi - 69) / 12);
  const sound = new Float32Array(3 * rate);
  for (const [multiple, weight, damping] of timbres[instrument]) {
    const frequency = hz * multiple;
    if (frequency >= rate / 2 - 1000) continue;
    const decay = Math.exp(-damping * (piano ? .66 + hz / 1550 : 1) / rate);
    const phase = tau * frequency / rate;
    let amplitude = weight;
    for (let i = 0; i < sound.length; i++) {
      sound[i] += amplitude * Math.sin(i * phase);
      amplitude *= decay;
    }
  }
  for (let i = 0; i < sound.length; i++) {
    const t = i / rate;
    sound[i] *= (1 - Math.exp(-t / (piano ? .005 : .009))) * Math.min(1, (3-t) * 10);
  }
  tones.set(key, sound);
  return sound;
}

function render(score) {
  const beat = 60 / score.bpm;
  const bars = score.repeat ? [...score.bars, ...score.bars] : score.bars;
  const length = Math.ceil((bars.length * score.meter * beat + 1.8) * rate);
  const left = new Float32Array(length), right = new Float32Array(length);

  function play(instrument, midi, at, duration, amplitude, pan) {
    const wave = tone(instrument, midi);
    const start = Math.round(at * rate);
    const tail = instrument === 'bell' ? .72 : .47;
    const notes = Math.min(wave.length, length - start, Math.ceil((duration + tail) * rate));
    const dl = Math.sqrt((1-pan) / 2) * amplitude, dr = Math.sqrt((1+pan) / 2) * amplitude;
    for (let i = 0; i < notes; i++) {
      const remain = Math.max(0, i / rate - duration) / tail;
      const sample = wave[i] * (1 - remain) ** 2;
      left[start+i] += sample * dl;
      right[start+i] += sample * dr;
    }
  }

  bars.forEach(([chord, melody], bar) => {
    const at = .075 + bar * score.meter * beat;
    const [bass, ...upper] = chords[chord];
    const last = bar === bars.length - 1;
    play('piano', bass, at, beat * (last ? 2.65 : 1.65), .13, -.24);
    if (!last) {
      upper.forEach((midi, i) => {
        play('piano', midi, at + (i*.47+.52)*beat, beat*1.34, .073, -.44+i*.21);
      });
      if (score.meter === 4) play('piano', bass+12, at+2.47*beat, beat, .078, -.24);
    } else {
      upper.forEach((midi, i) => play('piano', midi, at + i*.028, beat*2.65, .079, -.42+i*.25));
    }
    let position = 0;
    for (const symbol of melody.split(' ')) {
      const [name, duration = '1'] = symbol.split(':');
      const beats = Number(duration);
      if (name !== '-') {
        const midi = pitch[name[0]] + (Number(name[1])+1)*12;
        const emphasis = position === 0 ? 1.07 : .92 + .08*Math.sin(bar+position*2);
        play('piano', midi, at+position*beat+.014, beats*beat*(last ? 1.22 : .88), .22*emphasis, .13);
        if (position === 0 && (bar%4 === 0 || bar>=score.bars.length)) {
          play('bell', midi+12, at+.044, beat*.62, score.bpm>110 ? .038 : .024, .34);
        }
      }
      position += beats;
    }
    if (position > score.meter) throw new Error('Bar is longer than its meter: '+melody);
  });

  // A few quiet reflected signals give the instruments a small stereo room.
  let peak = 0;
  const delays = [.029, .061, .093, .137].map(seconds => Math.round(seconds * rate));
  for (let i = length - 1; i >= 0; i--) {
    const [a,b,c,d] = delays.map(delay => i-delay);
    left[i] += .12*(right[a]??0) + .09*(left[b]??0) + .05*(right[d]??0);
    right[i] += .13*(left[b]??0) + .075*(right[c]??0) + .04*(left[d]??0);
    const fade = Math.min(1, (length-i)/(rate*.38));
    left[i] *= fade;
    right[i] *= fade;
    peak = Math.max(peak, Math.abs(left[i]), Math.abs(right[i]));
  }
  return waveFile(left, right, .81 / peak);
}

function waveFile(left, right, scale) {
  const size = left.length * 4;
  const wav = Buffer.allocUnsafe(44 + size);
  wav.write('RIFF', 0);
  wav.writeUInt32LE(36 + size, 4);
  wav.write('WAVEfmt ', 8);
  wav.writeUInt32LE(16, 16);
  wav.writeUInt16LE(1, 20);
  wav.writeUInt16LE(2, 22);
  wav.writeUInt32LE(rate, 24);
  wav.writeUInt32LE(rate * 4, 28);
  wav.writeUInt16LE(4, 32);
  wav.writeUInt16LE(16, 34);
  wav.write('data', 36);
  wav.writeUInt32LE(size, 40);
  for (let i = 0; i < left.length; i++) {
    wav.writeInt16LE(Math.round(left[i]*scale*32767), 44+i*4);
    wav.writeInt16LE(Math.round(right[i]*scale*32767), 46+i*4);
  }
  return wav;
}

const folder = new URL('../public/music/', import.meta.url);
await mkdir(folder, {recursive:true});
for (const {id} of christmasTracks) {
  await writeFile(new URL(id + '.wav', folder), render(scores[id]));
}
