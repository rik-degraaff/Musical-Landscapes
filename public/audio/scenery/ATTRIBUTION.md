# Scenery Audio

- Water: "Water drop (splash)" by bolkmar, recorded in a bathroom with a Tascam DR-05 V2. [Source](https://freesound.org/people/bolkmar/sounds/451126/), [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/). The HQ MP3 preview is bundled; a trimmed, faded drop is repeated three times in the faucet sequence.
- Rooster: "Rooster crow" by arelitron, a Polish rooster recorded with a ZOOM H1N. [Source](https://freesound.org/people/arelitron/sounds/582624/), [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/). The HQ MP3 preview is bundled and converted to WAV with endpoint fades.
- Cow (`moo`): "Cow Moo 2" by invertedturtle, recorded in Bindera, New South Wales, Australia. [Source](https://freesound.org/people/invertedturtle/sounds/546479/), [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/). The HQ MP3 preview is bundled as `source/cow-moo.mp3`; its first 2.623 seconds are downmixed to mono, resampled to 48 kHz and faded over 15 ms at the start and 80 ms at the end. No pitch shifting or synthesized cow layer.
- Cricket (`cricket`): "cricket chirping (slow)" by _sinny_, a real cricket recorded with a Rode VideoMicro. [Source](https://freesound.org/people/_sinny_/sounds/822935/), [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/). The HQ MP3 preview is bundled as `source/cricket.mp3`; its first 2.4 seconds are downmixed to mono, resampled to 48 kHz and faded over 15 ms at the start and 60 ms at the end. Natural chirp timing is retained; no synthetic oscillator layer.
- Sounds without a usable real recording are original synthesised effects, listed under "Original Foley". All playback gain corrections are calculated offline from waveform/loudness measurements.

## Visitor Recordings

The following individual Freesound pages and their explicit [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/) license links were verified on 2026-10-11. The published HQ MP3 previews are bundled in `source/visitor-*.mp3`; no unverified recording or human animal impersonation is used. Metadata and exact preview URLs are in `VISITOR_RECORDINGS` in `src/audio/visitorSounds.js`, merged into the existing `FIELD_RECORDINGS` pipeline. All excerpts are downmixed to mono and resampled to 48 kHz; no pitch shifting or synthetic animal-call layer is added. Background sound present in the recordings is retained, not claimed to be studio-isolated.

| ID | Recording and Creator | Source | Rendered Excerpt and Processing |
| --- | --- | --- | --- |
| `sheep` | "Sheep baaing 5 - Norwegian sheep expressing itself concisely", michaelperfect. Norwegian sheep recorded with a RODE VideoMic in August 2023. | [710300](https://freesound.org/people/michaelperfect/sounds/710300/) | `source/visitor-sheep.mp3`; 0-1.825 s; fixed amplitude multiplier 0.85 to keep the peak below 0.9; 15 ms / 80 ms endpoint fades. |
| `horse` | "horse", dontwanttobehere. A horse neighing for snacks, with farm sounds in the background. | [656661](https://freesound.org/people/dontwanttobehere/sounds/656661/) | `source/visitor-horse.mp3`; 0.5-5.9 s (5.4 s), skipping the quiet lead-in; 25 ms / 120 ms fades. |
| `duck` | "Ducks Quacking To Each Other", OwennewO. A male and female duck quacking together. | [719115](https://freesound.org/people/OwennewO/sounds/719115/) | `source/visitor-duck.mp3`; 0-1.254 s; 15 ms / 60 ms fades. |
| `fox` | "red fox screeching.mp3", craigsays. Red fox calls, described as screeching by the uploader. | [537587](https://freesound.org/people/craigsays/sounds/537587/) | `source/visitor-fox.mp3`; 6.3-9.1 s (2.8 s), selecting isolated calls; 30 ms / 120 ms fades. |
| `dove` | "Collared Dove", D4XX. Recording of a collared dove. | [607243](https://freesound.org/people/D4XX/sounds/607243/) | `source/visitor-dove.mp3`; 0-1.598 s; 25 ms / 100 ms fades. |

The preview URLs were extracted from the individual pages, not inferred from titles. CC0 permits redistribution and modification, including commercial use. The source previews are retained for offline reproduction. License verification is recorded here and in the metadata; it is not a claim that an automated unit test can establish copyright ownership.

## Edited Recordings

67 scenery sounds are cut from the real recordings below. Freesound licences were read from each sound's own page on 2026-12-31; the files are the published HQ MP3 previews. The originals are kept in `recordings/scenery/`, outside the app, and every cut, position and setting is in `scripts/scenery-recordings.mjs`.

All of them go through the same steps in `scripts/edit-recording.mjs`, so they sound like one family: mono, a kept frequency band, steady background noise turned down, short cuts placed on the beats of the animation, loud peaks eased and rounded, and the same light outdoor echo as the synthesised effects. No recording is played whole, and some cuts are repeated or slightly changed in pitch.

The beluga clip is a US government recording. NOAA Fisheries publishes the walrus and killer whale clips from partner institutes with instructions for crediting them, but without a separate licence statement: NOAA [National Oceanic and Atmospheric Administration]. Northeast Fisheries Science Center. Passive Acoustics Branch. `Odro_Multisound_DFO_Sjare_04` (Fisheries and Oceans Canada) and `Oror_Multisound_AWI_Van_Opzeeland_01` (Alfred Wegener Institute).

| Used for | Recording and Creator | Source | Licence |
| --- | --- | --- | --- |
| `airplane` | "Propeller Plane", clif_creates | [251971](https://freesound.org/people/clif_creates/sounds/251971/) | CC0 1.0 |
| `arcticHare` | "bunny sneeze", lucyve | [205576](https://freesound.org/people/lucyve/sounds/205576/) | CC0 1.0 |
| `arcticHare` | "Rabbit Thump on Soil", kessir | [386007](https://freesound.org/people/kessir/sounds/386007/) | CC0 1.0 |
| `arcticWolf` | "Cooper Creek 20160313_014852 solitary wolf howl very clear.wav", betchkal | [500646](https://freesound.org/people/betchkal/sounds/500646/) | CC0 1.0 |
| `badger` | "badger eating peanuts", TEDAgame | [527390](https://freesound.org/people/TEDAgame/sounds/527390/) | CC0 1.0 |
| `balloon` | "Hot air balloon burner", YannSauvin | [778358](https://freesound.org/people/YannSauvin/sounds/778358/) | CC0 1.0 |
| `bambooChimes` | "bamboo wind chimes.wav", laffik | [587294](https://freesound.org/people/laffik/sounds/587294/) | CC0 1.0 |
| `bat`, `fruitBat` | "Bat wings", Gammelsmurfen778 (stiff leaves shaken like wings) | [546823](https://freesound.org/people/Gammelsmurfen778/sounds/546823/) | CC0 1.0 |
| `bee` | "Bumblebee", Breviceps | [466795](https://freesound.org/people/Breviceps/sounds/466795/) | CC0 1.0 |
| `bell` | "Old Church Bell.wav", dsp9000 | [76405](https://freesound.org/people/dsp9000/sounds/76405/) | CC0 1.0 |
| `bird` | "BIRDSong_Blackcap, Recording 9 _JW Audio", JW_Audio | [827197](https://freesound.org/people/JW_Audio/sounds/827197/) | CC0 1.0 |
| `chameleon` | "Tongue pop", OZØNA | [721074](https://freesound.org/people/OZ%C3%98NA/sounds/721074/) | CC0 1.0 |
| `chimes` | "Wind chimes 2 (loud)", giddster | [437336](https://freesound.org/people/giddster/sounds/437336/) | CC0 1.0 |
| `cicada` | "cicadas.wav", laughatlantic | [320113](https://freesound.org/people/laughatlantic/sounds/320113/) | CC0 1.0 |
| `cockatoo` | "Black Cockatoo (Calyptorhynchus banksii)", Breviceps | [535815](https://freesound.org/people/Breviceps/sounds/535815/) | CC0 1.0 |
| `crocodile` | "Alligator Growls 02.wav", D.jones | [527844](https://freesound.org/people/D.jones/sounds/527844/) | CC0 1.0 |
| `deer` | "Deer Meewing 01.wav", msantoro11 | [351113](https://freesound.org/people/msantoro11/sounds/351113/) | CC0 1.0 |
| `dragonfly` | "Dragonfly Flying By.wav", RatBird | [570203](https://freesound.org/people/RatBird/sounds/570203/) | CC0 1.0 |
| `elephant` | "Elephant Trumpets Growls.flac", D.jones | [527845](https://freesound.org/people/D.jones/sounds/527845/) | CC0 1.0 |
| `frog` | "Frog Croaking (UK Common Frog)", shaunhillyard | [532235](https://freesound.org/people/shaunhillyard/sounds/532235/) | CC0 1.0 |
| `fruitBat` | "Bats - Egyptian Fruit Bats", TheKingOfGeeks360 | [754020](https://freesound.org/people/TheKingOfGeeks360/sounds/754020/) | CC0 1.0 |
| `gorilla` | "Chest banging.wav", shutup_outcast (a person beating their chest; the spoken announcement is cut out) | [367821](https://freesound.org/people/shutup_outcast/sounds/367821/) | CC0 1.0 |
| `hedgehog` | "Angry hedgehog sniffing 1", fthgurdy | [528183](https://freesound.org/people/fthgurdy/sounds/528183/) | CC0 1.0 |
| `hippo` | "Hippopotamus Sounds", cmp1 | [759858](https://freesound.org/people/cmp1/sounds/759858/) | CC0 1.0 |
| `hummingbird` | "Chirping Hummingbird", karinalarasart | [541223](https://freesound.org/people/karinalarasart/sounds/541223/) | CC0 1.0 |
| `hummingbird` | "Hummingbird Fly-By", petebuchwald | [288888](https://freesound.org/people/petebuchwald/sounds/288888/) | CC0 1.0 |
| `husky` | "dog howling.wav", simcotter | [115357](https://freesound.org/people/simcotter/sounds/115357/) | CC0 1.0 |
| `iceChimes` | "Wine glass tinkles", jhumbucker | [193823](https://freesound.org/people/jhumbucker/sounds/193823/) | CC0 1.0 |
| `iceberg` | "Ice cracking", timbreknight (ice cracked by hand) | [342546](https://freesound.org/people/timbreknight/sounds/342546/) | CC0 1.0 |
| `icicles` | "Breaking icicles 4", AugustSandberg | [677718](https://freesound.org/people/AugustSandberg/sounds/677718/) | CC0 1.0 |
| `iguana` | "Tắc Kè 3", SieuAmThanh (a tokay gecko; iguanas are nearly silent) | [546287](https://freesound.org/people/SieuAmThanh/sounds/546287/) | CC0 1.0 |
| `jungleOwl` | "Owl Hoot", Breviceps | [465697](https://freesound.org/people/Breviceps/sounds/465697/) | CC0 1.0 |
| `lantern` | "Oil Lantern Open and Close", ImAFoley | [516740](https://freesound.org/people/ImAFoley/sounds/516740/) | CC0 1.0 |
| `macaw` | "Macaw Squawks", loganzsound | [875522](https://freesound.org/people/loganzsound/sounds/875522/) | CC0 1.0 |
| `monkey` | "monkeys3.wav", Radio_fragola_gorizia | [400086](https://freesound.org/people/Radio_fragola_gorizia/sounds/400086/) | CC0 1.0 |
| `moose` | "Moose_Elk.mp3", gleith (described as moose and elk together) | [486554](https://freesound.org/people/gleith/sounds/486554/) | CC0 1.0 |
| `morpho` | "Butterfly Wings Fluttering 1.wav", FunWithSound | [402781](https://freesound.org/people/FunWithSound/sounds/402781/) | CC0 1.0 |
| `moth` | "Flying moth 2.wav", nahmandub | [131340](https://freesound.org/people/nahmandub/sounds/131340/) | CC0 1.0 |
| `muskOx` | "Bison", timpet55 (an American bison) | [873888](https://freesound.org/people/timpet55/sounds/873888/) | CC0 1.0 |
| `orangutan` | "chimpanzee.wav", Radio_fragola_gorizia (described as a chimpanzee) | [400085](https://freesound.org/people/Radio_fragola_gorizia/sounds/400085/) | CC0 1.0 |
| `owl` | "Tawny Owl", faxfaxfax | [655380](https://freesound.org/people/faxfaxfax/sounds/655380/) | CC0 1.0 |
| `peacock` | "Bird, Peacock Call", Kinoton | [688203](https://freesound.org/people/Kinoton/sounds/688203/) | CC0 1.0 |
| `puffin` | "Puffin sound", shengjung425 | [736425](https://freesound.org/people/shengjung425/sounds/736425/) | CC0 1.0 |
| `raven` | "Raven call.wav", deleted_user_958643 | [328846](https://freesound.org/people/deleted_user_958643/sounds/328846/) | CC0 1.0 |
| `reindeer` | "Reindeer Sound Mating Male Park Japan", thabigm (labelled a reindeer, recorded in a Japanese deer park, so probably a sika deer) | [758377](https://freesound.org/people/thabigm/sounds/758377/) | CC0 1.0 |
| `seagull` | "seagull 2.wav", Snapper4298 | [166707](https://freesound.org/people/Snapper4298/sounds/166707/) | CC0 1.0 |
| `seal` | "Quick sea lion bark", RavenWolfProds (a sea lion) | [503658](https://freesound.org/people/RavenWolfProds/sounds/503658/) | CC0 1.0 |
| `sled` | "sled inuit drag across snow.wav", kyles | [450847](https://freesound.org/people/kyles/sounds/450847/) | CC0 1.0 |
| `sled` | "Sleigh bells hit", Selector | [369506](https://freesound.org/people/Selector/sounds/369506/) | CC0 1.0 |
| `snake` | "Snake hissing.mp3", schreibsel | [540162](https://freesound.org/people/schreibsel/sounds/540162/) | CC0 1.0 |
| `snowGoose` | "Snow Geese", bittermelonheart | [551469](https://freesound.org/people/bittermelonheart/sounds/551469/) | CC0 1.0 |
| `snowShelter` | "Snow Shovel; Driveway.wav", bodallasfan888 | [681611](https://freesound.org/people/bodallasfan888/sounds/681611/) | CC0 1.0 |
| `snowballs` | "JM_IMPACT_01c - Snow on cement.wav", Julien_Matthey | [167080](https://freesound.org/people/Julien_Matthey/sounds/167080/) | CC0 1.0 |
| `snowballs` | "JM_IMPACT_01b - Snow on cement.wav", Julien_Matthey | [167081](https://freesound.org/people/Julien_Matthey/sounds/167081/) | CC0 1.0 |
| `snowman` | "FOOT_STEPS_SNOW_HEAVY.wav", alexo400 (layered footsteps in snow) | [543385](https://freesound.org/people/alexo400/sounds/543385/) | CC0 1.0 |
| `snowmobile` | "Snowmobiles 1.wav", craig5595 | [560873](https://freesound.org/people/craig5595/sounds/560873/) | CC0 1.0 |
| `snowyOwl` | "Owl in snowy park", Urkki69 | [680324](https://freesound.org/people/Urkki69/sounds/680324/) | CC0 1.0 |
| `tiger` | "Tiger Roar", lauramellis | [263115](https://freesound.org/people/lauramellis/sounds/263115/) | CC0 1.0 |
| `leopard` | "Tiger.mp3", Bidone (a tiger, pitched up slightly for the leopard) | [67357](https://freesound.org/people/Bidone/sounds/67357/) | CC0 1.0 |
| `toucan` | "Toucans - Keel-billed Toucan", TheKingOfGeeks360 | [845715](https://freesound.org/people/TheKingOfGeeks360/sounds/845715/) | CC0 1.0 |
| `tractor` | "tractor idling", videog | [149193](https://freesound.org/people/videog/sounds/149193/) | CC0 1.0 |
| `treeFrog` | "TreeFrog.wav", fredrummer | [620971](https://freesound.org/people/fredrummer/sounds/620971/) | CC0 1.0 |
| `vineSwing` | "rope leathery creaking.wav", vestibule-door | [664929](https://freesound.org/people/vestibule-door/sounds/664929/) | CC0 1.0 |
| `waterwheel` | "water wheel", FillSoko | [257745](https://freesound.org/people/FillSoko/sounds/257745/) | CC0 1.0 |
| `windmill` | "Inside a traditional Dutch windmill, 2", pcwvdmark | [345846](https://freesound.org/people/pcwvdmark/sounds/345846/) | CC0 1.0 |
| `windsock` | "flag.wav", GeorgeHopkins | [448975](https://freesound.org/people/GeorgeHopkins/sounds/448975/) | CC0 1.0 |
| `woodpecker` | "Great Spotted Woodpecker", naturenotesuk | [428146](https://freesound.org/people/naturenotesuk/sounds/428146/) | CC0 1.0 |
| `beluga` | "Dele-multisound-NOAA-Castellote-01-beluga-clip", NOAA / M. Castellote | [NOAA Fisheries](https://www.fisheries.noaa.gov/national/science-data/sounds-ocean-mammals) | US public domain |
| `walrus` | "Odro-Multisound-DFO-Sjare-04-walrus-clip", Fisheries and Oceans Canada (DFO) / B. Sjare | [NOAA Fisheries](https://www.fisheries.noaa.gov/national/science-data/sounds-ocean-mammals) | Credit requested |
| `orca` | "Oror-Multisound-AWI-Van-Opzeeland-01-killer-clip", Alfred Wegener Institute (AWI) / I. Van Opzeeland | [NOAA Fisheries](https://www.fisheries.noaa.gov/national/science-data/sounds-ocean-mammals) | Credit requested |
| `arcticFox` | "red fox screeching.mp3", craigsays (a red fox, pitched up for the smaller Arctic fox) | [537587](https://freesound.org/people/craigsays/sounds/537587/) | CC0 1.0 |

```sh
npm run scenery:download -- --sounds=owl,tiger
npm run audio:analyze -- --preserve-existing --sounds=owl,tiger
```

## Original Foley

Eight sounds are original, deterministic synthesised effects without third-party audio: `riverTurtle`, `capybara`, `sloth` and `firefly` (`src/audio/jungleSounds.js`), `polarBear` and `narwhal` (`src/audio/arcticSounds.js`), `otter` and `shootingStar` (`src/audio/visitorSounds.js`). They illustrate the animal; they are not wildlife recordings.

## Bicycle

The bicycle uses “bike-bell.wav” by bsumusictech, a stereo recording of a bicycle bell. [Wikimedia Commons source](https://commons.wikimedia.org/wiki/File:Bsumusictech_bike-bell.wav), [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/). The bundled original is `source/bicycle-bell.wav`. The game plays a 1.24 s excerpt starting at 0.25 s, downmixed to mono and resampled to 48 kHz, with 12 ms and 120 ms endpoint fades.

```sh
npm run scenery:download -- --sounds=bikeBell
npm run audio:analyze -- --preserve-existing --sounds=bikeBell
```

## Reproduction

Source licenses were verified on the linked Freesound pages on 2026-10-10. CC0 permits redistribution and modification, including commercial use. Anonymous HQ preview downloads follow the existing water/rooster convention; no account or API key is needed. Exact download URLs and processing parameters are in `FIELD_RECORDINGS` in `src/audio/sceneSounds.js`.

From the repository root, using the installed `ffmpeg-static` toolchain:

```sh
npm run scenery:download -- --sounds=moo,cricket
npm run audio:analyze -- --preserve-existing --sounds=moo,cricket
node --test tests/sceneSounds.test.js tests/audioLevels.test.js
```

The analyzer writes 16-bit mono PCM WAVs and measures LUFS, RMS and true peak offline. These effects use the existing -23 LUFS target and -5 dBFS corrected peak ceiling. `--sounds` limits waveform generation; `--preserve-existing` keeps unchanged assets' static levels exactly. Omitting `--sounds` reproduces all scenery, including the original water and rooster processing. The bundled source previews allow offline processing even when Freesound is unavailable; their redistribution is covered by the same CC0 licenses.
