import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { editRecording, recordingPath } from '../scripts/edit-recording.mjs';
import { RECORDING_FILES, SCENERY_RECORDINGS } from '../scripts/scenery-recordings.mjs';
import { EVENT_SOUNDS, createEventSample } from '../src/audio/eventSounds.js';
import { FIELD_RECORDINGS, SCENE_SOUNDS } from '../src/audio/sceneSounds.js';

const credits = readFileSync(new URL('../public/audio/scenery/ATTRIBUTION.md', import.meta.url), 'utf8');
const wave = type => {
  const bytes = readFileSync(new URL(`../public/audio/scenery/${type}.wav`, import.meta.url));
  return Float32Array.from({ length: (bytes.length - 44) / 2 }, (_, index) => bytes.readInt16LE(44 + index * 2) / 32767);
};

test('every recording is present, credited and used', () => {
  const used = new Set(Object.values(SCENERY_RECORDINGS).flatMap(({ files }) => files));
  assert.deepEqual([...used].sort(), Object.keys(RECORDING_FILES).sort());
  for (const [name, file] of Object.entries(RECORDING_FILES)) {
    assert.ok(existsSync(recordingPath(name)), name);
    assert.ok(['CC0-1.0', 'US public domain', 'Credit requested'].includes(file.license), name);
    assert.ok(credits.includes(file.source) && credits.includes(file.by), `${name} is not credited`);
  }
});

test('recorded scenery replaces known sounds only once', () => {
  for (const [type, { files, clips }] of Object.entries(SCENERY_RECORDINGS)) {
    assert.ok(SCENE_SOUNDS.includes(type) || EVENT_SOUNDS.includes(type), type);
    if (EVENT_SOUNDS.includes(type)) assert.throws(() => createEventSample(type), /Unknown event foley/);
    assert.ok(!Object.hasOwn(FIELD_RECORDINGS, type), type);
    for (const clip of clips) assert.ok(clip[1] > clip[0] && (!clip[5] || files.includes(clip[5])), type);
  }
});

test('finished recordings are full-bodied, bounded and free of clicks at both ends', () => {
  for (const [type, { duration }] of Object.entries(SCENERY_RECORDINGS)) {
    const samples = wave(type);
    assert.equal(samples.length, Math.round(duration * 48000), type);
    assert.equal(samples[0], 0, type);
    assert.ok(Math.abs(samples.at(-1)) < .001, type);
    let energy = 0;
    for (const value of samples) {
      assert.ok(Math.abs(value) <= .81, type);
      energy += value * value;
    }
    assert.ok(Math.sqrt(energy / samples.length) > .02, `${type} must be audible`);
  }
});

test('bundled sounds match their cutting list', () => {
  // A spread of short, long, layered, pitched and single-channel cuts.
  for (const type of ['owl', 'tiger', 'arcticFox', 'iceChimes', 'seagull', 'sled', 'walrus', 'gorilla', 'waterwheel', 'fireworkRocket']) {
    const made = editRecording(type), kept = wave(type);
    let worst = 0;
    for (let index = 0; index < made.length; index++) worst = Math.max(worst, Math.abs(made[index] - kept[index]));
    assert.ok(worst < .002, `${type} differs from its recipe by ${worst}`);
  }
});
