// Tone, noise and strike generator used by the holiday sounds in eventSounds.js.
const TAU = 2 * Math.PI;

function envelope(elapsed, duration, attack, release, damping) {
  return Math.min(1, elapsed / attack, (duration - elapsed) / release) * Math.exp(-damping * elapsed);
}

export function call(start, duration, frequency, {
  glide = 0, vibrato = 0, flutter = 0, reed = 0.2, breath = 0.1, strength = 1, attack = 0.035,
} = {}) {
  return (time, low, air) => {
    const elapsed = time - start;
    if (elapsed < 0 || elapsed >= duration) return 0;
    const phase = TAU * elapsed * (frequency + glide * elapsed / (2 * duration)) + vibrato * Math.sin(TAU * 21 * elapsed);
    const voice = Math.sin(phase) * 0.65 + reed * (Math.sin(phase * 2) + Math.sin(phase * 3) * 0.46);
    const pulse = 0.68 + 0.32 * Math.cos(TAU * flutter * elapsed);
    return (voice + breath * (air + low * 0.7)) * pulse * strength * envelope(elapsed, duration, attack, 0.06, 2.4);
  };
}

export function rustle(start, duration, {weight = 0.35, flutter = 0, strength = 1, attack = 0.016, damping = 6} = {}) {
  return (time, low, air) => {
    const elapsed = time - start;
    if (elapsed < 0 || elapsed >= duration) return 0;
    const pulse = 0.22 + 0.78 * Math.cos(TAU * elapsed * (flutter + elapsed * flutter * 0.18)) ** 4;
    return (air + low * weight) * pulse * strength * envelope(elapsed, duration, attack, 0.036, damping);
  };
}

export function splash(start, duration, frequency, strength = 1) {
  return (time, low, air) => {
    const elapsed = time - start;
    if (elapsed < 0 || elapsed >= duration) return 0;
    const bubble = Math.sin(TAU * elapsed * (frequency + elapsed * frequency * 0.7));
    return (low * 1.6 + air * 0.85 + bubble * 0.27) * strength * envelope(elapsed, duration, 0.011, 0.045, 9);
  };
}

export function strike(start, duration, frequency, partials, strength = 1) {
  return (time, low, air) => {
    const elapsed = time - start;
    if (elapsed < 0 || elapsed >= duration) return 0;
    let ring = 0;
    for (const [ratio, level, damping] of partials) {
      ring += Math.sin(TAU * frequency * ratio * elapsed) * level * Math.exp(-damping * elapsed);
    }
    const click = (air + low * 0.25) * 0.25 * Math.exp(-elapsed * 96);
    return (ring + click) * strength * envelope(elapsed, duration, 0.004, 0.035, 0);
  };
}

export function renderFoley(type, specification, sampleRate) {
  if (!Number.isFinite(sampleRate) || sampleRate < 8000) throw new Error('Invalid scenery sample rate');
  const {duration, sounds} = specification;
  const samples = new Float32Array(Math.ceil(sampleRate * duration));
  let seed = [...type].reduce((hash, character) => Math.imul(hash, 31) + character.charCodeAt(0), 2166136261) >>> 0;
  let low = 0;
  let mid = 0;
  let peak = 0;
  const lowCoefficient = 1 - Math.exp(-TAU * 300 / sampleRate);
  const midCoefficient = 1 - Math.exp(-TAU * 2450 / sampleRate);
  for (let index = 0; index < samples.length; index++) {
    const time = index / sampleRate;
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    const noise = seed / 2147483648 - 1;
    low += lowCoefficient * (noise - low);
    mid += midCoefficient * (noise - mid);
    let value = 0;
    for (const sound of sounds) value += sound(time, low, mid - low);
    samples[index] = value;
    peak = Math.max(peak, Math.abs(value));
  }
  const gain = 0.8 / Math.max(peak, 0.001);
  for (let index = 0; index < samples.length; index++) samples[index] *= gain;
  return samples;
}
