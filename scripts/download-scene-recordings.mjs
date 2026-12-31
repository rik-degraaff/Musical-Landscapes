import { mkdir, writeFile } from 'node:fs/promises';
import { SCENE_RECORDINGS } from '../src/audio/sceneRecordings.js';
import { FIELD_RECORDINGS } from '../src/audio/sceneSounds.js';
import { RECORDING_FILES, SCENERY_RECORDINGS } from './scenery-recordings.mjs';

// Edited recordings can share or combine files; their originals stay out of the app.
const edited = Object.entries(SCENERY_RECORDINGS).flatMap(([sound, { files }]) => files.filter(name => !RECORDING_FILES[name].bundled).map(name => [name, { sound, url: RECORDING_FILES[name].url, file: `../../../../recordings/scenery/${name}.mp3` }]));
const recordings = { ...SCENE_RECORDINGS, ...FIELD_RECORDINGS, ...Object.fromEntries(edited) };
const requested = process.argv.find(argument => argument.startsWith('--sounds='))?.slice(9).split(',');
if (requested?.some(name => !Object.hasOwn(recordings, name) && !Object.hasOwn(SCENERY_RECORDINGS, name))) throw new Error('Unknown recorded scenery sound');

const destination = new URL('../public/audio/scenery/source/', import.meta.url);
await mkdir(destination, { recursive: true });
for (const [name, recording] of Object.entries(recordings)) {
  if (requested && !requested.includes(name) && !requested.includes(recording.sound)) continue;
  const response = await fetch(recording.url, { signal: AbortSignal.timeout(60000) });
  if (!response.ok) throw new Error(`Could not download ${name}: ${response.status}`);
  const bytes = Buffer.from(await response.arrayBuffer());
  if (bytes.length < 1000) throw new Error(`Empty ${name} recording`);
  await writeFile(new URL(recording.file, destination), bytes);
  console.log(`${name}: ${bytes.length} bytes`);
}