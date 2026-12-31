# Musical and instrument reference

For setup, profiles, caregiver settings, guides, and learning hints, see [the caregiver guide](caregiver-guide.md). This reference focuses on music, instruments, scenes, and audio behavior.

The trial plays Folk in Morning (Sunny Farm) and Early Night (Sleepy Night) with Piano, Drums, Ukulele, and Trumpet. Each instrument has three practice choices voiced in the current landscape’s key. The choices stay the same across complexity levels. Guided activities use excerpts and rhythm variations of the first phrase. The full version uses the complete catalog and practice library described below.

## Musical system

Landscape playback selects whole authored four- or eight-bar chord progressions through weighted Markov transitions. Folk, Jazz, Rock, Samba and Classical share the motifs in `src/data/compositionPhrases.js`. Each style adds its own phrases, family maps, weights, and movement shapes. Random draws select progression and motif states. Deterministic voice leading renders chord-relative contours within playable ranges and canonical string voicings.

Tap one of the sky clouds to change the music weather. Farm clouds cycle Folk → Jazz → Rock → Folk. Jungle clouds cycle Samba → Folk → Jazz → Rock → Samba. Arctic clouds cycle Classical → Folk → Jazz → Rock → Classical. Sparse pale clouds indicate Folk, denser blue-gray clouds indicate Jazz, warm peach clouds indicate Rock, mint-green clouds indicate Samba and pale violet clouds indicate Classical. Style changes begin at the next downbeat and blend their movement, harmony, motif, rhythm, ensemble coordination, and voicing constraints over eight bars. Each movement selects a shape-dependent set of ideas and schedules them in long, overlapping phases. The next movement is planned before the handoff so tension, idea weights, and melodic anchors crossfade. Movement-level similarity biases melody parts toward a shared contour or anchor, while the accompaniment pair can rotate slowly at movement boundaries. Small deterministic noise and bounded chord-tone and register variations add motion within playable harmony. Style and movement data define the progressions, shapes, motifs and numerical rules used by the shared bar renderer.

At most two active instruments from piano, guitar, ukulele, accordion and harp supply chordal accompaniment; other pitched parts play melodies and drums supply percussion. The pair stays stable within a movement, then may rotate gradually at the planned handoff. Equipping alone does not displace active accompaniment. Only the equipped instrument's saved tier restricts its motif pool and controls; unequipped parts use Advanced. The shared progression is filtered to remain playable for the planned parts, so equipped tier restrictions can also limit its harmony. These are structural constraints, not measured musical-quality scores.

Changing the landscape changes both the tonic and mode: Morning (Sunny Farm) **A major**, Midday (Little Garden) **E major**, Afternoon (Pond Meadow) **A major**, Dusk **C-sharp minor**, Early Night **A minor**, Late Night **F minor**, Pre-Dawn (First Light) **D-flat major**, then back to Morning and Midday. Minor scenes use natural-minor harmony and diatonic minor chord libraries, not major phrases with a different root label. D-flat major and F minor use flat chord labels; internal sampler pitches retain sharp enharmonic spellings. Generated notes fit the instruments' playable banks; authored practice phrases retain octave folding for marimba and pan flute. Percussion labels remain unchanged.

The Jungle has its own seven-scene progression. Morning Clearing begins in **D major**, followed by River Bend in **G major**, Waterfall in **F major**, Canopy Sunset in **E minor**, Night Pool in **B minor**, Moonlit Stream in **D minor**, and Misty Dawn in **B-flat major**. D minor and B-flat major use flat chord labels and sharp enharmonic sampler spellings. A bicycle trip asks the shared transport for the destination's morning key and default genre on arrival. The Farm opens in Folk, the Jungle in Samba, and the Arctic in Classical.

The Arctic begins in **G major** (Snowy Morning), then **D major** (Frozen Coast), **C major** (Winter Valley), **E minor** (Frozen Waterfall), **B minor** (Twilight Hollow), **A minor** (Aurora Bay), and **F major** (Glacier Dawn). It follows the same shared transport and returns to its morning scene.

## Instrument sounds

Click-only activation of a note control plays one short note through the same owned voice path as held input. Guitar and ukulele chord activation selects a shape for subsequent string plucks; activating that chord again or resetting input clears the selection. Pointer and keyboard holds retain their existing release behavior.

Rock uses the existing acoustic samples with straight eighths, a kick/snare backbeat on alternating quarter beats, soft hi-hat offbeats and occasional small tom turns. Nine tiered authored motifs add bouncy chord strums and repeating sing-along hooks; repeated contours keep their exact pitches. Verse/chorus and sing-along movement shapes favor shared melodic ideas, modest register variation and familiar I–V–IV–I / I–V–vi–IV progressions (diatonic equivalents in minor scenes). Simple parts keep four or fewer quarter-beat events. Rock tone gently rounds the acoustic samples and shortens their gates, with bounded accents and the existing .72 velocity ceiling. It adds no distortion; genre gain is separately bounded as described below. Its motifs also enter the existing phrase selector and composition-derived practice pool.

Samba layers a two-beat low-drum pulse, light shaker and hat syncopation, short offbeat chord voicings, and melodic calls and answers. Its written motifs have three complexity tiers. The style uses distinct diatonic progressions and gently shortened acoustic articulation through the same tone path as the other genres.

Classical uses lyrical melodic arches, broken triads and Alberti-style patterns, gentle four-beat percussion, and nine tiered authored motifs. Its andante and rondo movement shapes use three diatonic progressions. The style favors longer gates and softer accents with bounded harp and piano gain trims. Written motifs also enter the phrase selector and the practice library.

Jazz adds `brassCall` (Simple and above) and `brassRiff` (Standard and above): authored repeated chord tones, modest alternating accents, short gaps and a resolving answer. Trumpet is more likely to select them than the softer winds. Repeated contours retain their exact pitch through deterministic voicing; they do not gain random chromatic dissonance. Jazz eighth-note offbeats are delayed by .16 beats. Folk retains its straight pulse, open strums and lyrical phrases.

Style data supplies per-instrument tone cutoff, note gate and accent depth. A gentle high-frequency shelf attenuates by up to 4 dB above its cutoff; it never boosts frequencies. Jazz gives trumpet a gently brighter edge and shorter articulation, with rounder piano/string comping and slightly more defined marimba/wind phrases. Folk stays close to the original open acoustic sound, with a softer trumpet. No distortion or resonance boost is added; authored velocities remain capped at .72. These are gentle phrasing/colour choices for young children, not harsh brass effects.

The movement planner derives a stable per-instrument colour from its seed: cutoff varies by at most 3.5%, gate/accent by at most 2.5%, well below the genre differences. Colours crossfade at movement handoffs, and style settings interpolate throughout the existing eight-bar genre transition. `plan.movement.performance` exposes the applied settings; each event carries its gate so playback, autoplay cues and composition-derived practice durations agree. Tone filters affect both manual and sampled voices, while manual hold/release ownership stays unchanged. Bar-time automation ramps for 120 ms, is replaced on lookahead replans, and is canceled with pending playback. Drums retain their dry sampled signal path.

Recorded notes retain their measured loudness correction and peak headroom. Default session levels balance representative rendered parts, with percussion slightly ahead. The Sound tab’s **Restore defaults** resets every instrument and scenery slider immediately, preserving active parts and child preferences. Genre data adds a separate bounded gain trim (−2 to +1.5 dB), shared by manual and automatic pitched voices: Folk gently favors accordion/harp, Jazz piano/trumpet, and Rock guitar/ukulele, and Classical harp/piano. These trims blend at existing genre transitions, do not vary randomly with movements, and never alter user slider values or lift muted instruments.

All ten instruments play recorded samples through Tone.js Sampler:

- **Piano**: sampled acoustic grand piano with natural hammer attacks and resonant decays.
- **Acoustic guitar**: nylon-string recordings, fingerpicked phrases and chord voicings; chord notes are staggered by 16 ms for a gentle strum.
- **Drums**: recorded MuldjordKit kick, snare, closed hi-hat, high/floor toms, crash and ride, plus a CC0 hand clap. Shortened snare/hat recordings provide stylized rim/shaker accents, not separate rim or shaker recordings.
- **Trumpet**: sampled brass attacks and body rather than a saw oscillator.
- **Marimba**: sampled wooden bars with natural attack and decay.
- **Flute**: recorded flute tone, including its natural breath character.
- **Accordion**: recorded reeds with polyphonic held notes and automatic bellows.
- **Harp**: recorded orchestral harp with individual plucks and ringing string sweeps.

Piano, guitar, trumpet, marimba, flute, pan flute, accordion and harp use FluidR3 GM recordings distributed by MIDI.js Soundfonts. Ukulele uses genuine Flight Fireball tenor ukulele recordings by Mateusz Dąbrowski from FreePats, licensed CC0, not repurposed guitar audio. Thirteen selected ukulele root recordings are bundled unchanged as FLAC; nearby pitches are resampled, and pitches above C6 are transposed from the top root. Pan flute has 22 chromatic FluidR3 `pan_flute` recordings C4-A5. New phrases include gentle uke strums, re-entrant picking and lyrical pan-pipe motifs. Samples and their measured calibration are bundled locally. These are sampled instruments, not multi-velocity physical models. Manual trumpet/flute/pan-flute/accordion voices use cached sustain loops selected by waveform similarity and blended over 60 ms; the attack is preserved and the loop seam follows adjacent waveform samples.

All instrument recordings are bundled under `public/audio/instruments/`, so runtime playback has no sound-CDN dependency. The expanded exact-pitch bank takes longer to decode on first use. The Play screen waits for every sample and the reverb to be ready. Failed loads show a retry instead of enabling silent instruments. A short, restrained convolution reverb adds space to pitched instruments; the acoustic drums remain dry and all voices feed the master limiter.

Credits and sample licenses are included in [the attribution document](../public/audio/instruments/ATTRIBUTION.md). FluidR3 samples follow the distribution's CC-BY 3.0 notice, MuldjordKit uses CC-BY 4.0, and the clap is CC0. Upstream drum license documents are included alongside the audio.

To reproduce the sample downloads:

```bash
npm run samples:download
```

The downloader parses the soundfont data without executing remote JavaScript, extracts selected MP3s without re-encoding, checks FLAC signatures, and downloads the upstream drum license files.

After adding recordings, `node scripts/analyze-audio.mjs --instruments-only --preserve-existing` measures changed instrument files without regenerating scenery. `npm run audio:balance` renders a representative selection of Folk phrases across C, A and F minor, including melody and accompaniment roles, and reports approximate LUFS/default-gain suggestions under `test-results/mix-calibration/`. The model includes sample correction, envelopes, velocities and drum hit lengths; it excludes reverb, tone shelves, master limiting and physical speaker response. Defaults target roughly −35 LUFS for pitched parts and −33 LUFS for percussion before the master path. These are relative calibration targets, not device listening levels, and do not replace an audition.

## Audio behaviour

- Tapping an instrument ramps its gain in over ~45 ms.
- Tapping it again ramps it to -60 dB immediately and releases sustained voices.
- Transport events check the instrument's current active state before playing, so inactive instruments do not continue making notes.
- With all instruments off, the transport keeps running for the silent metronome; instruments rejoin the ongoing musical timeline when enabled.
- Interactive scene sounds respond immediately, independently of the musical transport. Three voices per object support overlapping taps without cutting off other objects.
- Audio unlock begins inside the Play gesture, and subsequent instrument/object gestures resume audio after a browser suspension.
- Where supported, FarmJam requests `navigator.audioSession.type = 'playback'` before unlocking audio, so iOS uses media playback instead of silencing Web Audio with the ringer switch. Unsupported or rejected Audio Session APIs do not block ordinary playback. See [WebKit's silent-switch report and resolution](https://bugs.webkit.org/show_bug.cgi?id=237322).
- Audio unlock/recovery has a five-second timeout. A fresh tap or key press makes a new native resume attempt even when an automatic resume is still pending. Audio-context closure and Audio Session interruptions stop owned playback and expose their status through the sound-help symbol; an inactive session alone is not treated as a failure.
- The speaker symbol opens optional sound help from the menu, landscape and practice room. It highlights detectable paused/blocked/closed audio or a fully muted session mix. Retry plays a quiet test note through the existing master limiter. Browser state and even an internal output meter cannot establish that the device speaker is audible: hardware volume, Silent mode, tab mute and output routing may remain invisible. The symbol stays available when the browser reports running audio.
- Backgrounding, page hiding, or an audio-context interruption stops the transport, clears pending notes and UI cues, and releases held manual inputs and sounding samples. On return, active instruments and the metronome restart together at a fresh downbeat rather than trying to replay missed callbacks. Instrument selections, active states, tempo, and sound settings are retained. If the browser requires a gesture to resume audio, the next tap/key press retries recovery.
- Trumpet lip and valve ownership is cleared on blur, backgrounding, and audio interruption. Window-level pointer release/cancel and mouse-button-loss handling prevent missed local releases from leaving an indefinitely looping wind voice.
- Bar downbeats use the transport callback's audio timestamp directly; later notes use transport positions. Drum labels map to explicit sampler pitches and hit-specific durations.
- Each scene has two scenery objects or visitors. Each environment's morning has a bicycle in addition to that pair.
- Instrument volume settings are remembered when a muted instrument is switched back on.
- Opening the mixer requires two clicks or taps within 450 ms; a single click/tap still closes it. Keyboard users can activate the focused mixer button twice with Enter or Space.
- Equipping adds a transient +3 dB boost to that instrument's base mixer level, capped at 0 dB; -60 dB mute remains muted. Putting it down removes the boost without changing the base mix or stored preferences.
- The mixer has one shared **Scenery sounds** slider for all non-instrument sounds, including a mute setting at -60 dB. Its setting lasts across scenes within the play session and does not alter instrument levels.
- Sound sliders and **Restore defaults** apply immediately to the live session. Restore resets every instrument's base gain and scenery gain, preserving active states and instrument/display preferences. Sound levels are not saved on Settings close; instrument/display preferences save as they change.
- Instruments can be toggled from a keyboard as well as by touch or mouse; canceled drags are cleared without toggling. Scene, mixer and object controls use standard buttons.

Manual pitched voices use native buffer sources, tracked after release in `retiringVoices` until `source.onended` disconnects them; hard stops also shorten already-fading tails. Cleanup attempts `source.stop()` in `finally`, even when envelope automation is unsupported or throws. A scene-key change clears every instrument's pending events, releases sampler and manual notes, discards queued manual wake notes, and resets gesture ownership. Other context changes use the relevant instrument/input scope, not a global clear on every piano press: same-owner pitch replacement preserves unrelated piano touches and multitouch chords. Pitched sampler note-set changes release the previous set before replacement attacks at the scheduled timestamp; drums bypass this replacement rule so cymbal tails can overlap. Guitar/ukulele chord changes stop strings from the previous shape. Swipe input resets clear pointer ownership, and mouse movement with no button held ends the held swipe.

## Scenes

Each scene entry makes one random roll. Exactly **25%** selects the first visitor below, **5%** selects the second, and **70%** keeps the regular pair. A visitor replaces one member of the pair. The pair stays stable through taps, the travel map, Settings and rerenders. Starting play or entering a scene, including a return to a previously visited scene, makes a fresh roll.

| Scene | First visitor (25%) | Second visitor (5%) |
| --- | --- | --- |
| Farm (Sunny Farm) | Sheep | Horse |
| Garden (Little Garden) | Bumblebee | Woodpecker |
| Pond (Pond Meadow) | Duck | Otter |
| Dusk (Evening Meadow) | Cicada | Hot-air balloon |
| Night (Sleepy Night) | Fox | Badger |
| Late night (Moonlit Meadow) | Luna moth | Shooting star |
| Dawn (First Light) | Dove | Deer |
| Jungle Morning Clearing | Toucan | Butterfly |
| Jungle River Bend | Lizard | Capybara |
| Jungle Waterfall | Dragonfly | Tree frog |
| Jungle Canopy Sunset | Sloth | Gorilla |
| Jungle Night Pool | Fruit bat | Firefly |
| Jungle Moonlit Stream | Leopard | Snake |
| Jungle Misty Dawn | Hummingbird | Peacock |
| Arctic Snowy Morning | Arctic hare | Husky |
| Arctic Frozen Coast | Puffin | Snow goose |
| Arctic Winter Valley | Musk ox | Moose |
| Arctic Frozen Waterfall | Wolf | Snowballs |
| Arctic Twilight Hollow | Raven | Windsock |
| Arctic Aurora Bay | Beluga whale | Iceberg |
| Arctic Glacier Dawn | Seagull | Snow shelter |

Visitors have matching illustrations, tap animations and sound effects. Nearly all animals and objects use real recordings, most of them **CC0 1.0**, edited to share one gentle outdoor sound. Twelve use original synthesised effects, either because no usable recording was found (river turtle, capybara, sloth, firefly, polar bear, narwhal, otter and shooting star) or because it suits them better (little bell, both butterflies and the snow shelter). The bell rings when the map opens and when the rider departs, through the same **Scenery sounds** volume control as the animals. Recording sources, licenses and processing details are in [Scenery Attribution](../public/audio/scenery/ATTRIBUTION.md).

## Manual Performance

Drag any instrument onto the child to equip it. A large playable version opens along the bottom, while the landscape, other instruments, scene sounds and settings remain usable above it. Active playback continues uninterrupted when equipping or putting down an instrument. Interacting with manual controls stops only that instrument's automatic phrase; tap its small drawing to resume. Drag the drawing away to end manual play, or use the return icon. Switching equipment, canceled pointers, window blur and hidden tabs release manual voices.

- **Piano**: 19 chromatic keys from C4 through F#5, with simultaneous touch chords and press/release sustain.
- Manual piano key-up has a 900 ms exponential release instead of the short wind-note release. Unequipping, window blur and same-pointer retriggers use a separate quick fade.
- **Trumpet**: hold and slide across six lip-register segments, combining the three valves for concert-pitch notes. The lip area occupies 40% of the play surface; the shortened trumpet illustration sits to its right, with wide valve targets across 46% of the surface. Lip slurs and fine pitch bends remain available. This is not a transposing written-pitch notation system.
- **Ukulele (default)**: pluck or strum four re-entrant G4/C4/E4/A4 strings. All chord strings sound, with orange fret markers and optional diagrams. The shorter neck has 18 frets.
- **Pan flute (default)**: hold a pipe or swipe across the chromatic C4-A5 pipe bank. It is monophonic, sustains while held and releases when the pointer leaves. Autoplay lights the sounding pipe.
- **Guitar (optional)**: pluck or strum six E2/A2/D3/G3/B3/E4 strings. Every chord string sounds; orange fret positions are always visible and fingering diagrams remain optional.
- **Flute**: hold standard Boehm physical-key combinations to sound notes automatically, with no breath button or strength slider. The headjoint is on the left, followed by left-hand and right-hand key groups along the tube. Thumb keys sit below the left-hand group, trill levers are offset above the body, and the low rollers and gizmo cluster around the footjoint on the right. A pitch-position control built into the headjoint selects the register needed for repeated fingerings.
- **Drums**: tap the corresponding kit piece: kick, snare, high tom, floor tom, hi-hat, crash, ride, rim, shaker or hand clap.
- **Marimba**: strike chromatic C5–A6 bars; their natural tails decay after release.
- **Accordion**: hold keys to sustain notes, release to stop, or sweep between keys. Multiple keys make chords. Bellows are automatic at every level. Simple offers five notes; Standard offers eight diatonic notes; Advanced opens chromatic C4–C6 in two rows of larger touch targets.
- **Harp**: pluck individual strings or sweep across them, with overlapping natural decays. Simple offers five strings; Standard offers eight diatonic strings; Advanced opens chromatic C4–C6 in two rows of larger touch targets. Both new instruments share their canonical profile banks with composition, autoplay, practice, harmony hints and guide demonstrations.

All play controls support simultaneous touch input. Focused note/valve/chord controls can also be held with Space or Enter. Focus a landscape instrument and press E to equip it without dragging. Guitar strings can be activated with Space or Enter. Dropped instruments slide away from other instruments, scene controls and objects; positions are rechecked when the scene or viewport changes.

Piano, guitar and marimba also respond to swipes that begin outside playable keys, bars or strings. Pointer paths are sampled between motion events, so fast sweeps play every crossed target in either direction. Piano notes release when the finger leaves their key or the keyboard; marimba and guitar strikes retain their natural tails. Mouse hover alone never plays a note. Each finger owns its own swipe, and canceling a gesture, switching equipment or leaving the window clears its held notes and highlights.

## Practice Room

Double-tap the avatar or its equipped instrument, or activate the avatar from the keyboard. Entry preserves the playback state from before the first tap. An equipped instrument is selected initially. The room uses the current scene key and each instrument's saved difficulty. Guided exercises use a small deterministic selection of canonical notes and fingerings. Every guided instrument presents three canonical sounds, even when the child hears or copies just one. A young trumpet player can use three pitch positions with preset fingerings. The full library keeps the original authored exercises first, followed by compatible accompaniment and melody motifs.

**Hear it** plays one pass without a count-in. **Copy it** waits for the highlighted sound. **Tap the rhythm** voices the model on the current instrument and accepts any of its sounds to score the onset. It starts with a steady pulse, gives two audible lead-in clicks, then accepts one response on the shared audio clock. **Play with the band** uses two quieter partners and fixed harmony compatible with the exercise. It can run freely until stopped. **Phrase challenge** uses the real instrument and ends after one timed attempt.

Full practice includes the legacy Listen, Learn, Rhythm and Together exercises, along with instrument, phrase and tempo selection. Learn accepts grouped actions and waits for every required note. In the timed tools an upcoming action is previewed before its acceptance window. The instrument stops inviting a note once the window closes. Starts within half a beat of the target can count. Attempt details count complete actions, including grouped chords. The orange duration bar follows the played example. Holding a note is optional for scoring.

Guided and full views share the same instrument note ownership. Stop, help, instrument changes, blur and exit cancel pending practice work and release inputs. Reopening the room restores the age-appropriate opening. Leaving restores farm playback, equipment, pinned phrase, tempo and metronome sound on a fresh downbeat.

## Environments

1. **Sunny Farm** — cow and tractor
2. **Little Garden** — outdoor faucet and bird
3. **Pond Meadow** — frog and windmill
4. **Evening Meadow** — a setting sun, early stars and fireflies, a chirping cricket and a banking propeller airplane
5. **Sleepy Night** — the first moonrise, with bell and owl
6. **Moonlit Meadow** — a distinct late-night willow grove, silver stream and moonflowers, with a fluttering bat and rustling hedgehog
7. **First Light** — pale, cold pre-dawn light over blue-grey misty fields, a recorded rooster crow and swaying wind chimes

The sun or moon advances to the next scene in the current environment. The morning bicycle opens travel to either of the other environments.

| Jungle scene | Regular objects |
| --- | --- |
| Morning Clearing | Parrot and elephant |
| River Bend | Crocodile and hippo |
| Waterfall | Turtle and waterwheel |
| Canopy Sunset | Monkey and vine swing |
| Night Pool | Owl and tiger |
| Moonlit Stream | Chameleon and bamboo wind chimes |
| Misty Dawn | Cockatoo and orangutan |

| Arctic scene | Regular objects |
| --- | --- |
| Snowy Morning | Polar bear and sled |
| Frozen Coast | Seal and walrus |
| Winter Valley | Reindeer and snowman |
| Frozen Waterfall | Arctic fox and icicles |
| Twilight Hollow | Snowy owl and lantern |
| Aurora Bay | Narwhal and ice chimes |
| Glacier Dawn | Orca and snowmobile |

In Evening Meadow, tapping the cricket makes it hop and rub its wings to a real CC0 cricket recording. The farm cow also plays a real CC0 moo recording. Source credits and reproducible processing commands are in [the scenery attribution file](../public/audio/scenery/ATTRIBUTION.md). The airplane flies a loop with a spinning propeller and a soft engine that rises and falls with it. Late-night bat wings and hedgehog footsteps have distinct original foley rendered to local WAVs. All effects use offline loudness analysis and the shared scenery mixer; reduced-motion preferences apply to their visual reactions.

## Interactive objects

Placement follows each object's identity, not the location of the slot it replaces. [Scene.jsx](../src/scenes/Scene.jsx) imports [object-placement.css](../src/scenes/object-placement.css) after the animation styles; its anchors align objects with the scenery in [LandscapeArt.jsx](../src/scenes/LandscapeArt.jsx). Cow, sheep, horse and tractor occupy the farm ground/pasture; faucet stands on garden ground; rooster, cricket, cicada, hedgehog, fox, badger and deer stay on dry ground. Bird, owl and dove perch by tree branches, bell and chimes hang by branches, woodpecker has a rooted stump, and bees hover at the flowerbed. Duck and otter swim in the pond, frog sits on the dry left bank, and windmill stands on the right bank. Airplane, bat, balloon, luna moth and shooting star use sky anchors.

Standard object widths use `clamp(76px, min(13.4vh, 12vw), 120px)`, with height at 87.5% of width. Windmill is square at 90-160px; tractor is 84-145px; airplane is 76-128px. Horizontal bounds retain a 4px inset. Short landscapes adjust branch, stump, windmill and bat positions; opening a manual instrument preserves object sizes and shifts the duck from 53% to 62% across the scene to clear the held instrument. The pond bank artwork remains a small supporting detail rather than a replacement for per-object anchors.

Each object has a distinct sound and its own replayable response. `REACTIONS` in [reactions.js](../src/scenes/reactions.js) choreographs the named parts of every drawing (`data-part`) in seconds, on the same beats as its sound: the cow lifts her head and opens her mouth for both moos, the frog croaks, leaps and lands with a splash before croaking again, the gorilla drums its chest on each thump, the chameleon changes colour before its tongue pops out, and an orca breaches while it calls. Drawn effects (sound waves, splashes, snow, dust, leaves, feathers and breath) start on those beats too. Between taps the objects blink, breathe, flick a tail or hover. Reduced motion keeps the resting pose and still plays the sound. `tests/reactions.test.js` compares the choreography with the bundled WAVs, so a changed sound or movement that drifts apart fails.

[scenery-recordings.mjs](../scripts/scenery-recordings.mjs) lists every real recording and where it is cut. [edit-recording.mjs](../scripts/edit-recording.mjs) gives them all the same treatment: background noise turned down, cuts placed on the animation's beats, peaks eased, and a light outdoor echo. Cut times come from spectrograms, so check new cuts for speech and handling noise. The remaining animal and object sounds come from the small synthesiser in [foley.js](../src/audio/foley.js): voices with a glottal pulse, formants, breath and pitch curves; struck wood, metal, ice and skin with their own overtones; air, grains, drops, splashes and engines; and a light outdoor echo. A recording can carry a quiet synthesised layer (`foley`), and `LEVEL_CHANGES` sets sounds that should sit above or below the shared loudness. Holiday sounds come from `eventSounds.js`: older ones use the generator in `eventFoley.js`, newer ones `foley.js`, and four are real recordings.

The faucet uses one shared audio/animation timeline: quiet drop impacts at 0.28, 0.93 and 1.58 seconds, with silence between them. Animation start time accounts for the browser audio-output clock. Repeated taps restart the faucet sequence instead of stacking multiple leaks. Other scenery sounds retain their overlapping tap voices.

The faucet now uses an actual recorded water drop rather than a synthesized plop; the sunrise rooster is also a real recording. Both are CC0, bundled locally, and credited in [Scenery Attribution](../public/audio/scenery/ATTRIBUTION.md). Other object sounds are original procedural effects rendered to local WAV assets offline. No sound CDN is used during playback. Samples have tapered endpoints; the master limiter also covers scene sounds.

## Measured Default Balance

Every playback asset is decoded and analyzed offline using FFmpeg: integrated EBU R128/BS.1770 loudness (LUFS), full-waveform RMS, gated active RMS, and true/sample peak. Silence is excluded from the active RMS calculation using 50 ms blocks within 20 dB of the loudest block. Gated active RMS is the fallback for clips too short to yield finite integrated LUFS.

The analyzer precalculates a gain toward -20 LUFS for instrument recordings, -23 LUFS for scenery, and a deliberately quieter -26 LUFS target for dripping water. Corrections are bounded to -24 through +18 dB and constrained by a -5 dBFS true/sample-peak ceiling. Transient-heavy samples may remain below the loudness target to preserve their peaks; this is linear gain, not compression. The instrument mixer defaults and authored note velocities then retain the musical foreground/accompaniment balance.

Default mixer gains are calibrated separately for comparable played-note output: piano -9, drums -6, guitar -9, trumpet -4, marimba -14, flute -3, ukulele -13 and pan flute -6 dB. Identical slider values would not balance these different envelopes and timbres. A browser regression renders the actual corrected buffers and wind sustain loops offline at a common velocity, compares representative C4 notes (C5 for marimba and kick for drums), and requires peak-window RMS levels to stay within 10 dB, because the defaults are balanced on whole phrases rather than on this single note. Offline rendering captures short attacks without animation-frame timing loss. This is a reference-note check, not a claim that every pitch, chord or phrase has identical perceived loudness; existing live full-mix headroom checks remain unchanged.

The complete measurements, asset SHA-256 hashes and gains are committed in [audioLevels.json](../src/audio/audioLevels.json). Instrument corrections are applied once to decoded sample buffers; scenery corrections are applied to each player's gain, before the shared scenery slider. No loudness analysis runs during playback. Tests reject stale measurements when an audio asset changes, verify runtime gain application, and exercise the full mix through the master limiter.

Regenerate the recordings and calibration with:

```bash
npm run scenery:download
npm run audio:analyze
npm test
```

To add measurements for new recordings without replacing existing gain choices, run `npm run audio:analyze -- --preserve-existing`. Gains are retained only when the asset hash is unchanged.

The analyzer also re-cuts the edited recordings, regenerates the synthesised scenery WAVs and builds the three-drop faucet sequence at its existing animated impact times, with a two-second duration so the last recorded drop can decay naturally. The download scripts never execute remote JavaScript. FFmpeg is a development-only dependency; it is not shipped to browsers.





