// Turns raw field recordings into one family of game sounds: the same clean-up,
// the same gentle peaks and the same light outdoor echo as the synthesised effects.
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import ffmpeg from 'ffmpeg-static';
import { addSpace, renderSound } from '../src/audio/foley.js';
import { RECORDING_FILES, SCENERY_RECORDINGS } from './scenery-recordings.mjs';

export const recordingPath = name => fileURLToPath(new URL(RECORDING_FILES[name].bundled ? `../${RECORDING_FILES[name].bundled}` : `../recordings/scenery/${name}.mp3`, import.meta.url));

function decode(name, { low, high = 9000 }, rate) {
  // Take the left channel where a "stereo" copy cancels itself out in mono.
  const mono = RECORDING_FILES[name].left ? 'pan=mono|c0=c0' : 'aformat=channel_layouts=mono';
  const band = `highpass=f=${low},highpass=f=${low},lowpass=f=${high}`;
  const result = spawnSync(ffmpeg, ['-v', 'error', '-i', recordingPath(name), '-af', `${mono},aresample=${rate},${band}`, '-f', 'f32le', '-ac', '1', 'pipe:1'], { maxBuffer: 64 * 1024 * 1024 });
  if (result.status !== 0) throw new Error(`Could not read ${name}: ${result.stderr}`);
  const samples = new Float32Array(result.stdout.length >> 2);
  for (let index = 0; index < samples.length; index++) samples[index] = result.stdout.readFloatLE(index * 4);
  return samples;
}

const SIZE = 2048, HOP = SIZE / 4;
const hann = Float64Array.from({ length: SIZE }, (_, index) => .5 - .5 * Math.cos(2 * Math.PI * index / SIZE));
function fft(re, im, inverse) {
  for (let i = 1, j = 0; i < SIZE; i++) {
    let bit = SIZE >> 1;
    for (; j & bit; bit >>= 1) j ^= bit;
    j ^= bit;
    if (i < j) { [re[i], re[j]] = [re[j], re[i]]; [im[i], im[j]] = [im[j], im[i]]; }
  }
  for (let span = 2; span <= SIZE; span *= 2) {
    const half = span / 2, step = (inverse ? 2 : -2) * Math.PI / span;
    for (let k = 0; k < half; k++) {
      const c = Math.cos(step * k), s = Math.sin(step * k);
      for (let i = k; i < SIZE; i += span) {
        const a = re[i + half] * c - im[i + half] * s, b = re[i + half] * s + im[i + half] * c;
        re[i + half] = re[i] - a; im[i + half] = im[i] - b; re[i] += a; im[i] += b;
      }
    }
  }
}

// Turn down what is always there (wind, traffic, hiss) and keep what stands out.
// The quietest fifth of the recording is the noise print for each frequency.
function clean(samples, depth, ranges) {
  const bins = SIZE / 2 + 1, frames = Math.floor((samples.length - SIZE) / HOP) + 1;
  if (!depth || frames < 8) return samples;
  const spectrum = frame => {
    const re = new Float64Array(SIZE), im = new Float64Array(SIZE);
    for (let index = 0; index < SIZE; index++) re[index] = (samples[frame * HOP + index] ?? 0) * hann[index];
    fft(re, im);
    return [re, im];
  };
  const stride = Math.max(1, Math.floor(frames / 400)), prints = [];
  for (let frame = 0; frame < frames; frame += stride) {
    const [re, im] = spectrum(frame), power = new Float64Array(bins);
    for (let bin = 0; bin < bins; bin++) power[bin] = re[bin] ** 2 + im[bin] ** 2;
    prints.push(power);
  }
  const noise = Float64Array.from({ length: bins }, (_, bin) => prints.map(print => print[bin]).sort((a, b) => a - b)[Math.floor(prints.length * .2)] * 2.2);
  const out = new Float32Array(samples.length), floor = 10 ** (-depth / 20);
  for (const [from, to] of ranges) {
    const first = Math.max(0, Math.floor(from / HOP) - 4), last = Math.min(frames - 1, Math.ceil(to / HOP) + 1);
    const part = new Float64Array(samples.length ? (last - first) * HOP + SIZE : 0);
    let held = new Float64Array(bins);
    for (let frame = first; frame <= last; frame++) {
      const [re, im] = spectrum(frame), gain = new Float64Array(bins);
      for (let bin = 0; bin < bins; bin++) {
        const power = re[bin] ** 2 + im[bin] ** 2;
        gain[bin] = Math.max(floor, held[bin] * .6, 1 - 1.6 * noise[bin] / (power + 1e-20));
      }
      held = gain;
      for (let bin = 0; bin < bins; bin++) {
        const smooth = (gain[Math.max(0, bin - 1)] + 2 * gain[bin] + gain[Math.min(bins - 1, bin + 1)]) / 4;
        re[bin] *= smooth; im[bin] *= smooth;
        if (bin && bin < SIZE / 2) { re[SIZE - bin] *= smooth; im[SIZE - bin] *= smooth; }
      }
      fft(re, im, true);
      for (let index = 0; index < SIZE; index++) part[(frame - first) * HOP + index] += re[index] / SIZE * hann[index] / 1.5;
    }
    for (let index = from; index < Math.min(to, samples.length); index++) out[index] = part[index - first * HOP];
  }
  return out;
}

// Ease loud peaks down so a bark or a bang never jumps out at a small child.
function settle(samples, rate) {
  const attack = Math.exp(-1 / (rate * .002)), release = Math.exp(-1 / (rate * .09));
  let level = 0;
  for (let index = 0; index < samples.length; index++) {
    const value = Math.abs(samples[index]);
    level = value > level ? attack * level + (1 - attack) * value : release * level + (1 - release) * value;
    if (level > .3) samples[index] *= Math.sqrt(.3 / level);
  }
}
// How loud the sound is while something is happening, leaving out the pauses.
function body(samples, rate) {
  const step = Math.round(rate * .05), blocks = [];
  for (let start = 0; start < samples.length; start += step) {
    let energy = 0;
    for (let index = start; index < Math.min(samples.length, start + step); index++) energy += samples[index] ** 2;
    blocks.push(energy / step);
  }
  const loudest = Math.max(...blocks), active = blocks.filter(value => value > loudest / 100);
  return Math.sqrt(active.reduce((sum, value) => sum + value, 0) / active.length);
}
const scaleToPeak = (samples, target) => {
  let peak = 0;
  for (const value of samples) peak = Math.max(peak, Math.abs(value));
  if (!peak) throw new Error('This cut is silent');
  for (let index = 0; index < samples.length; index++) samples[index] *= target / peak;
};

export function editRecording(type, rate = 48000) {
  const recipe = SCENERY_RECORDINGS[type];
  if (!recipe) throw new Error(`No recording for ${type}`);
  const { files, duration, clips, clean: depth = 12, fade: [fadeIn, fadeOut] = [.015, .06], space = .16, firm = 13, foley } = recipe;
  const sources = Object.fromEntries(files.map(name => {
    const ranges = clips.filter(clip => (clip[5] ?? files[0]) === name).map(([from, to]) => [Math.round(from * rate), Math.round(to * rate)]);
    return [name, clean(decode(name, recipe, rate), depth, ranges)];
  }));
  const out = new Float32Array(Math.round(duration * rate));
  for (const [from, to, at, gain = 1, speed = 1, name = files[0]] of clips) {
    const source = sources[name], start = Math.round(from * rate), length = Math.floor((to - from) * rate / speed);
    if (Math.round(to * rate) > source.length + rate * .05) throw new Error(`${type} cuts past the end of ${name}`);
    const cut = new Float32Array(length);
    for (let index = 0; index < length; index++) {
      const position = start + index * speed, whole = Math.floor(position), rest = position - whole;
      cut[index] = (source[whole] ?? 0) * (1 - rest) + (source[whole + 1] ?? 0) * rest;
    }
    scaleToPeak(cut, gain);
    const place = Math.round(at * rate);
    for (let index = 0; index < length && place + index < out.length; index++) {
      const edge = Math.min(1, index / (fadeIn * rate), (length - 1 - index) / (fadeOut * rate));
      out[place + index] += cut[index] * (.5 - .5 * Math.cos(Math.PI * edge));
    }
  }
  if (foley) {
    const [gain, sounds] = foley, layer = renderSound(type, { duration, space: 0, sounds }, rate);
    for (let index = 0; index < out.length; index++) out[index] += (layer[index] ?? 0) * gain;
  }
  scaleToPeak(out, .8);
  settle(out, rate);
  // Clicks and cracks are too quick for that. Round them the way the synthesised
  // effects are rounded, or they leave the rest of the sound too quiet.
  for (let pass = 0; pass < 6; pass++) {
    scaleToPeak(out, .8);
    if (body(out, rate) > .8 * 10 ** (-firm / 20)) break;
    for (let index = 0; index < out.length; index++) out[index] = Math.tanh(out[index] * 1.9);
  }
  addSpace(out, rate, space);
  scaleToPeak(out, .8);
  const tail = Math.round(rate * .12);
  for (let index = 0; index < tail; index++) out[out.length - 1 - index] *= index / tail;
  out[0] = 0;
  return out;
}
