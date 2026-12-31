import * as Tone from 'tone';
import { BPM, BAR, AVAILABLE_INSTRUMENTS as INSTRUMENTS, CHORD_INSTRUMENTS } from '../utils/music';
import { Composition, compositionProfile } from '../utils/composition';
import {compositionStyle,blendCompositionStyles} from '../data/compositionStyles.js';
import { SCENE_SOUNDS } from './sceneSounds';
import audioLevels from './audioLevels.json';
import { DRUM_NOTES, DRUM_DURATIONS, DRUM_SAMPLES, SAMPLE_LIBRARY, sampleUrls } from './sampleLibrary';
import { createSustainLoop, MANUAL_RELEASE } from './envelopes';
import { STRING_INSTRUMENTS } from '../utils/guitar';
import {beatOffset} from '../utils/practice';
import {releaseManualVoice} from './voiceCleanup';
import { AudioResources } from './resources';
import { parseMidi, prepareSampleCandidates, selectNearestSample } from './sampleSelection';
import { disconnectManualVoice, finishManualVoice } from './manualVoice';
import { capturePracticeSnapshot, restorePracticeSnapshot } from './session';
import { attachOwnedSamplerVoices } from './samplerVoices';
import { requestPlaybackSession, startAudioContext } from './playback';

const MIN_GAIN = -60;
const FADE_SECONDS = 0.045;
const instrumentNames = Object.keys(INSTRUMENTS);

export class AudioEngine {
  constructor({instruments=instrumentNames,sceneSounds=SCENE_SOUNDS}={}) {
    this.instrumentNames=instruments;
    this.sceneSounds=sceneSounds;
    this.ready = false;
    this.started = false;
    this.transportEvent = null;
    this.tempo = BPM;
    this.tempoHeld = false;
    this.metronomeSound = false;
    this.metronomeEvent = null;
    this.onMetronomeBeat = null;
    this.beatIndex = 0;
    this.barIndex = 0;
    this.active = Object.fromEntries(instruments.map(name => [name, false]));
    this.volumes = Object.fromEntries(instruments.map(name => [name, INSTRUMENTS[name].volume]));
    this.composition = new Composition();
    this.genre='folk';
    this.genreTransition=null;
    this.harmonyPlan = null;
    this.onHarmonyChange = null;
    this.pendingEvents = new Map();
    this.pendingEventBars = new Map();
    this.scheduledBars = new Map();
    this.nodes = {};
    this.root = 'C';
    this.barRoot = this.root;
    this.playbackRoot = this.root;
    this.onSceneKeyChange = null;
    this.performanceSettings = {};
    this.sceneVolume = -4;
    this.manualInstrument = null;
    this.onActiveChange = null;
    this.manualAutoplayVersion = 0;
    this.onManualAutoplayEvent = null;
    this.manualVoices = new Map();
    this.retiringVoices = new Set();
    this.playingNotes = new Map();
    this.pendingManualNotes = new Map();
    this.backgrounded = false;
    this.resumePromise = null;
    this.lifecycleCleanup = null;
    this.audioStatus = 'unavailable';
    this.onAudioStatus = null;
    this.playbackVersion = 0;
    this.equippedPhrase=null;
    this.phraseIdentity=null;
    this.phrasePinned=false;
    this.practiceSession=null;
    this.onPracticeInput=null;
    this.practiceRun=null;
    this.practiceRunVersion=0;
    this.onPracticeInterrupt=null;
    this.audioGeneration = 0;
    this.initPromise = null;
    this.initializationAttempt = null;
    this.resources = null;
  }

  async init() {
    if (this.ready) return;
    if (this.initPromise) return this.initPromise;
    const attempt = { generation: ++this.audioGeneration, resources: new AudioResources(), nodes: {} };
    this.initializationAttempt = attempt;
    const promise = Promise.race([
      this.initialize(),
      attempt.resources.cancelled.then(() => { throw new Error('Audio initialization cancelled'); }),
    ]);
    this.initPromise = promise;
    try {
      await promise;
    } catch (error) {
      attempt.resources.dispose();
      if (this.initializationAttempt === attempt) this.dispose();
      throw error;
    } finally {
      if (this.initPromise === promise) this.initPromise = null;
      if (this.initializationAttempt === attempt) this.initializationAttempt = null;
    }
  }

  async initialize() {
    const attempt = this.initializationAttempt;
    const resources = attempt.resources;
    requestPlaybackSession();
    await startAudioContext(() => Tone.start(), Tone.getContext().rawContext, {cancelled: resources.cancelled});
    resources.check();
    Tone.Transport.bpm.value = this.tempo;
    Tone.Transport.swing = 0;
    Tone.Transport.swingSubdivision = '8n';
    attempt.limiter = resources.own(new Tone.Limiter(-1)).toDestination();
    attempt.master = resources.own(new Tone.Gain(0.8)).connect(attempt.limiter);
    attempt.metronomeSynth = resources.own(new Tone.Synth({oscillator:{type:'sine'},envelope:{attack:.001,decay:.035,sustain:0,release:.015},volume:-20})).connect(attempt.master);
    attempt.reverb = resources.own(new Tone.Reverb({ decay: 1.2, preDelay: 0.018, wet: 0.09 })).connect(attempt.master);
    const loads = [resources.load(attempt.reverb, () => attempt.reverb.ready)];
    for (const name of this.instrumentNames) {
      const gain = resources.own(new Tone.Volume(MIN_GAIN)).connect(name === 'drums' ? attempt.master : attempt.reverb);
      const styleGain = name==='drums'?null:resources.own(new Tone.Volume(compositionStyle(this.genre).performance[name].gainDb??0)).connect(gain);
      const tone = name==='drums'?null:resources.own(new Tone.Filter({type:'highshelf',frequency:compositionStyle(this.genre).performance[name].cutoff,gain:-4,rolloff:-12})).connect(styleGain);
      attempt.nodes[name] = { gain, tone, styleGain };
      loads.push(this.createSampledInstrument(name, attempt));
    }
    await Promise.all(loads);
    resources.check();
    await this.createSceneSounds(attempt);
    resources.check();
    if (this.initializationAttempt !== attempt || this.audioGeneration !== attempt.generation) throw new Error('Audio initialization cancelled');
    for (const key of ['nodes', 'limiter', 'master', 'metronomeSynth', 'reverb', 'sceneGain', 'sceneBuffers', 'scenePlayers', 'sceneVoices']) this[key] = attempt[key];
    this.resources = resources;
    this.ready = true;
    this.metronomeEvent = Tone.Transport.scheduleRepeat(time=>{
      if(!this.ready||attempt.generation!==this.audioGeneration||this.tempoHeld||this.backgrounded)return;
      const version=this.playbackVersion;
      const beat=this.beatIndex++;
      if(this.metronomeSound)this.metronomeSynth.triggerAttackRelease(beat%4===0?'C6':'G5',.035,time,.5);
      Tone.Draw.schedule(()=>{if(this.ready&&!this.tempoHeld&&!this.backgrounded&&version===this.playbackVersion)this.onMetronomeBeat?.(beat);},time);
    },'4n');
    this.installLifecycle();
    this.ensureTransport();
  }

  installLifecycle() {
    this.lifecycleCleanup?.();
    const context=Tone.getContext().rawContext;
    const session=requestPlaybackSession();
    const hidden=()=>{if(document.hidden)this.suspendPlayback();else this.resumePlayback();};
    const suspend=()=>this.suspendPlayback();
    const resume=()=>{if(!document.hidden)this.resumePlayback();};
    // An automatic resume can remain pending until a gesture. Always make a new
    // native resume call during that gesture rather than reusing the pending one.
    const gesture=()=>{if(!document.hidden)this.resumePlayback({gesture:true});};
    const state=()=>{if(context.state==='running'&&session?.state!=='interrupted')resume();else suspend();this.updateAudioStatus();};
    document.addEventListener('visibilitychange',hidden);
    window.addEventListener('pagehide',suspend);
    window.addEventListener('pageshow',resume);
    window.addEventListener('focus',resume);
    window.addEventListener('pointerdown',gesture,true);
    window.addEventListener('keydown',gesture,true);
    context.addEventListener('statechange',state);
    session?.addEventListener?.('statechange',state);
    this.lifecycleCleanup=()=>{
      document.removeEventListener('visibilitychange',hidden);
      window.removeEventListener('pagehide',suspend);
      window.removeEventListener('pageshow',resume);
      window.removeEventListener('focus',resume);
      window.removeEventListener('pointerdown',gesture,true);
      window.removeEventListener('keydown',gesture,true);
      context.removeEventListener('statechange',state);
      session?.removeEventListener?.('statechange',state);
    };
    if(document.hidden||context.state!=='running'||session?.state==='interrupted')this.suspendPlayback();
    this.updateAudioStatus();
  }

  updateAudioStatus() {
    const state=Tone.getContext().rawContext.state;
    let interrupted=false;
    try { interrupted=globalThis.navigator?.audioSession?.state==='interrupted'; } catch { /* Optional API. */ }
    const status=!this.ready?'unavailable':state==='closed'?'closed':interrupted?'interrupted':this.backgrounded&&state==='running'?'suspended':state;
    if(this.audioStatus!==status){this.audioStatus=status;this.onAudioStatus?.(status);}
  }

  suspendPlayback() {
    if(!this.ready||this.backgrounded)return;
    this.backgrounded=true;
    this.updateAudioStatus();
    if(this.practiceSession){this.stopPracticeRun();this.onPracticeInterrupt?.();}
    window.dispatchEvent(new Event('farmjam-input-reset'));
    this.playbackVersion++;
    this.manualAutoplayVersion++;
    Tone.Transport.stop();
    Tone.Transport.position=0;
    this.clearPendingEvents();
    this.barIndex=0;
    this.beatIndex=0;
    this.composition.reset();
    this.harmonyPlan=null;
    this.onHarmonyChange?.(null);
    this.stopManualVoices();
    this.metronomeSynth.triggerRelease();
    this.onManualAutoplayEvent?.(null);
    for(const node of Object.values(this.nodes)){
      node.gain.volume.value=MIN_GAIN;
      const release=node.synth.release;
      node.synth.release=.005;
      node.synth.releaseAll(Tone.immediate());
      node.synth.release=release;
    }
    for(const players of Object.values(this.scenePlayers??{}))for(const player of players)if(player.state==='started')player.stop();
  }

  resumePlayback({gesture=false}={}) {
    if(!this.ready||!this.backgrounded||document.hidden)return Promise.resolve();
    if(Tone.getContext().rawContext.state==='closed'){this.updateAudioStatus();return Promise.resolve();}
    if(this.resumePromise&&!gesture)return this.resumePromise;
    const generation=this.audioGeneration;
    requestPlaybackSession();
    const promise=startAudioContext(()=>Tone.start(),Tone.getContext().rawContext,{cancelled:this.resources?.cancelled}).then(()=>{
      if(generation!==this.audioGeneration||!this.ready||!this.backgrounded||document.hidden||Tone.getContext().rawContext.state!=='running')return;
      try { if(globalThis.navigator?.audioSession?.state==='interrupted')return; } catch { /* Optional API. */ }
      this.backgrounded=false;
      this.updateAudioStatus();
      for(const [name,node] of Object.entries(this.nodes))node.gain.volume.rampTo(!this.tempoHeld&&(this.active[name]||this.manualInstrument===name)?this.effectiveVolume(name):MIN_GAIN,.025);
      this.ensureTransport();
    }).catch(()=>{if(generation===this.audioGeneration&&this.ready)this.updateAudioStatus();}).finally(()=>{if(this.resumePromise===promise)this.resumePromise=null;});
    this.resumePromise=promise;
    return promise;
  }

  async testSound() {
    const generation=this.audioGeneration;
    await this.resumePlayback({gesture:true});
    if(generation!==this.audioGeneration||!this.ready||this.backgrounded||document.hidden||Tone.getContext().rawContext.state!=='running')return false;
    // A gentle test through the existing master/limiter, independent of the mix.
    this.metronomeSynth.triggerAttackRelease('C5',.15,Tone.now(),.3);
    return true;
  }

  async createSampledInstrument(name, attempt) {
    const { resources, nodes } = attempt;
    const baseUrl = `${import.meta.env.BASE_URL}audio/instruments/`;
    const urls = name === 'drums' ? {
      C2: `drums/${DRUM_SAMPLES.kick.file}`,
      D2: `drums/${DRUM_SAMPLES.snare.file}`,
      'F#2': `drums/${DRUM_SAMPLES.hat.file}`,
      G2: `drums/${DRUM_SAMPLES.tom.file}`,
      'D#2': `drums/${DRUM_SAMPLES.clap.file}`,
      'C#2': `drums/${DRUM_SAMPLES.snare.file}`,
      'A#2': `drums/${DRUM_SAMPLES.hat.file}`,
      'C#3': `drums/${DRUM_SAMPLES.crash.file}`,
      'D#3': `drums/${DRUM_SAMPLES.ride.file}`,
      F2: `drums/${DRUM_SAMPLES.floorTom.file}`,
    } : sampleUrls(name);
    const buffers = {};
    nodes[name].buffers = buffers;
    await Promise.all(Object.entries(urls).map(async ([note, file]) => {
      const buffer = resources.own(new Tone.ToneAudioBuffer());
      buffers[note] = buffer;
      await resources.load(buffer, () => buffer.load(`${baseUrl}${file}`));
      resources.check();
      const correction = Tone.dbToGain(audioLevels[`instruments/${file}`].gainDb);
      const decoded = buffer.get();
      for (let channel = 0; channel < decoded.numberOfChannels; channel++) {
        const waveform = decoded.getChannelData(channel);
        for (let index = 0; index < waveform.length; index++) waveform[index] *= correction;
      }
      if (['melody','flute','panflute','accordion'].includes(name)) {
        const midi = parseMidi(note);
        const channels = Array.from({length:decoded.numberOfChannels},(_,channel)=>decoded.getChannelData(channel));
        const loop = createSustainLoop(channels, decoded.sampleRate, 440 * 2 ** ((midi - 69) / 12));
        const sustain = Tone.getContext().rawContext.createBuffer(decoded.numberOfChannels, loop.waveforms[0].length, decoded.sampleRate);
        loop.waveforms.forEach((waveform,channel)=>sustain.copyToChannel(waveform,channel));
        nodes[name].sustainLoops ??= {};
        nodes[name].sustainLoops[note] = { buffer:sustain, loopStart:loop.loopStart, loopEnd:loop.loopEnd };
      }
    }));
    resources.check();
    nodes[name].sampleCandidates = prepareSampleCandidates(buffers);
    return new Promise((resolve, reject) => {
      const sampler = resources.own(new Tone.Sampler({
        urls: buffers,
        baseUrl,
        attack: 0.002,
        release: name === 'drums' ? 0.08 : SAMPLE_LIBRARY[name].release,
        curve: 'exponential',
        onload: resolve,
        onerror: error => reject(new Error(`Could not load ${INSTRUMENTS[name].label} recordings`, { cause: error })),
      })).connect(nodes[name].tone??nodes[name].gain);
      nodes[name].synth = sampler;
      nodes[name].samplerVoices=attachOwnedSamplerVoices({Frequency:Tone.Frequency,Time:Tone.Time,ToneBufferSource:Tone.ToneBufferSource,immediate:Tone.immediate},sampler,buffers);
    });
  }

  async createSceneSounds(attempt) {
    const { resources } = attempt;
    attempt.sceneGain = resources.own(new Tone.Volume(this.sceneVolume)).connect(attempt.master);
    attempt.sceneBuffers = {};
    attempt.scenePlayers = {};
    attempt.sceneVoices = {};
    await Promise.all(this.sceneSounds.map(async type => {
      const buffer = resources.own(new Tone.ToneAudioBuffer());
      attempt.sceneBuffers[type] = buffer;
      await resources.load(buffer, () => buffer.load(`${import.meta.env.BASE_URL}audio/scenery/${type}.wav`));
      resources.check();
      attempt.scenePlayers[type] = Array.from({ length: 3 }, () => resources.own(new Tone.Player({ url: buffer, fadeOut: 0.025, volume: audioLevels[`scenery/${type}.wav`].gainDb })).connect(attempt.sceneGain));
      attempt.sceneVoices[type] = 0;
    }));
  }

  setSceneKey(root) {
    // `root` is the requested scene key; `playbackRoot` stays on the currently audible key
    // until its bar boundary. Replan only future bars so an in-flight bar is never retuned.
    if(root===this.root)return;
    this.root = root;
    this.onHarmonyChange?.(null);
    const playing=this.ready&&Tone.Transport.state==='started'&&this.barIndex>0&&!this.backgrounded&&!this.tempoHeld&&!this.practiceSession&&(Object.values(this.active).some(Boolean)||this.manualVoices.size>0||this.retiringVoices.size>0||Object.values(this.nodes).some(node=>node.samplerVoices?.voices.size>0));
    const ticks=this.barIndex>0?Tone.Transport.getTicksAtTime(Tone.immediate()):0;
    const bar=Math.max(0,Math.floor(ticks/(Tone.Transport.PPQ*4)));
    const future=playing?this.scheduledBars.get(bar+1):null;
    // The transport keeps counting bars while no instrument plays, but the
    // composer only retains recent ones. Never replan from before that window.
    this.composition.invalidateFrom(playing?bar+1:Math.max(bar,this.composition.firstRetainedBar));
    if(!playing)this.barRoot=root;
    if(this.ready){
      if(!playing){
        this.applySceneKey(root);
        this.clearPendingEvents();
        for(const node of Object.values(this.nodes))node.synth.releaseAll(Tone.immediate());
        this.playingNotes.clear();
        this.barRoot=root;
      }
    }
    if(this.ready&&this.manualInstrument){
      this.equippedPhrase=null;this.phraseIdentity=null;this.phrasePinned=false;
    }
    if(future){
      for(const [id,eventBar] of this.pendingEventBars)if(eventBar===bar+1){Tone.Transport.clear(id);this.pendingEvents.delete(id);this.pendingEventBars.delete(id);}
      for(const node of Object.values(this.nodes))node.samplerVoices?.cancelFrom(future.time);
      this.scheduleBarEvents(future.time,bar+1);
    }
  }

  setGenre(genre) {
    compositionStyle(genre);
    if(genre===this.genre)return false;
    const from=this.genre;
    const currentBar=Math.max(0,Math.floor(Tone.Transport.getTicksAtTime(Tone.immediate())/(Tone.Transport.PPQ*4)));
    const startBar=this.barIndex>0?currentBar+1:0;
    const previous=this.genreTransition;
    const amount=previous?Math.max(0,Math.min(1,(currentBar-previous.startBar)/previous.durationBars)):1;
    const fromPerformance=previous?blendCompositionStyles(previous.from,from,amount,previous.fromPerformance).performance:compositionStyle(from).performance;
    this.genre=genre;
    this.genreTransition={from,to:genre,startBar,durationBars:8,fromPerformance};
    this.refreshFutureBars();
    return true;
  }

  applySceneKey(root) {
    if(root===this.playbackRoot)return;
    this.playbackRoot=root;
    window.dispatchEvent(new Event('farmjam-input-reset'));
    this.stopManualVoices();
    this.onManualAutoplayEvent?.(null);
    this.onSceneKeyChange?.(root);
  }

  setInstrumentActive(name, active) {
    if (!this.ready || !this.nodes[name]) return;
    Tone.start().catch(console.error);
    const transportWasPlaying = Tone.Transport.state === 'started' && this.barIndex > 0;
    if (this.active[name] === active) return;
    this.active[name] = active;
    if(this.phrasePinned&&this.manualInstrument&&name!==this.manualInstrument){
      const previousRole=this.equippedPhrase?.role;
      const nextRole=this.compositionRole(this.manualInstrument,this.active);
      if(previousRole&&previousRole!==nextRole){this.phrasePinned=false;this.equippedPhrase=null;this.phraseIdentity=null;}
    }
    this.onActiveChange?.(name, active);
    if (name === this.manualInstrument) {
      this.manualAutoplayVersion++;
      this.onManualAutoplayEvent?.(null);
    }
    const node = this.nodes[name];
    node.gain.volume.rampTo(!this.tempoHeld && !this.backgrounded && (active || this.manualInstrument === name) ? this.effectiveVolume(name) : MIN_GAIN, FADE_SECONDS);
    if (!active) {
      this.clearPendingEvents(name);
      node.synth.releaseAll();
      this.playingNotes.delete(name);
    }
    this.compositionOptions();
    this.refreshFutureBars();
    this.ensureTransport();
    if (active && transportWasPlaying && !this.tempoHeld && !this.backgrounded) this.playPickup(name);
  }

  setManualInstrument(name) {
    if (!this.ready || name === this.manualInstrument) return;
    this.stopManualVoices();
    const previous = this.manualInstrument;
    this.manualInstrument = name;
    this.equippedPhrase=null;this.phraseIdentity=null;this.phrasePinned=false;
    this.manualAutoplayVersion++;
    this.onManualAutoplayEvent?.(null);
    if(name&&(this.performanceSettings[name]?.complexity??1.5)<=1){
      this.clearPendingEvents(name);
      this.nodes[name].synth.releaseAll();
    }
    this.refreshFutureBars();
    if (previous) this.nodes[previous].gain.volume.rampTo(!this.tempoHeld&&!this.backgrounded&&this.active[previous] ? this.effectiveVolume(previous) : MIN_GAIN, FADE_SECONDS);
    if (name) {
      this.nodes[name].gain.volume.rampTo(this.tempoHeld||this.backgrounded?MIN_GAIN:this.effectiveVolume(name), FADE_SECONDS);
    }
    this.ensureTransport();
  }

  get manualAutoplay() {
    return Boolean(this.manualInstrument && this.active[this.manualInstrument]);
  }

  manualNoteOn(note, token, velocity = 0.65, legato = false) {
    if(this.tempoHeld||document.hidden)return;
    if(this.backgrounded){
      if(!this.ready)return;
      const pending={note,token,velocity,legato,instrument:this.manualInstrument};
      this.pendingManualNotes.set(token,pending);
      this.resumePlayback().then(()=>{
        if(this.pendingManualNotes.get(token)!==pending)return;
        this.pendingManualNotes.delete(token);
        if(!this.backgrounded&&!document.hidden&&this.manualInstrument===pending.instrument)this.manualNoteOn(note,token,velocity,legato);
      });
      return;
    }
    if (this.manualAutoplay) this.setManualAutoplay(false);
    const name = this.manualInstrument;
    if (!this.ready || !name) return;
    const existing=this.manualVoices.get(token);
    if(this.practiceSession&&(!['flute','melody','panflute'].includes(name)||existing?.note!==note)){
      const time=Tone.immediate();
      this.onPracticeInput?.({name,note,token,time,ticks:this.practiceTicks(time)});
    }
    Tone.start().catch(console.error);
    if (['flute','melody','panflute'].includes(name)) {
      const current=this.manualVoices.get(token);
      if(current?.note===note) {
        current.envelope.gain.setTargetAtTime(velocity,Tone.getContext().rawContext.currentTime,.025);
        return;
      }
      for(const owner of [...this.manualVoices.keys()])this.manualNoteOff(owner,true);
    }
    this.manualNoteOff(token, true);
    if (name === 'drums') {
      this.playEvent(name, { note, velocity }, Tone.immediate() + 0.015);
      return;
    }
    const pitch = parseMidi(note);
    if (pitch === null) return;
    const selected = selectNearestSample(this.nodes[name].sampleCandidates, pitch);
    if (!selected) return;
    const context = Tone.getContext().rawContext;
    const source = context.createBufferSource();
    const envelope = context.createGain();
    const loop = this.nodes[name].sustainLoops?.[selected.note];
    source.buffer = loop?.buffer ?? this.nodes[name].buffers[selected.note].get();
    source.playbackRate.value = 2 ** ((pitch - selected.midi) / 12);
    if (['melody','flute','panflute','accordion'].includes(name)) {
      source.loop = true;
      source.loopStart = loop.loopStart;
      source.loopEnd = loop.loopEnd;
    }
    source.connect(envelope);
    Tone.connect(envelope, this.nodes[name].tone??this.nodes[name].gain);
    const when = context.currentTime + 0.015;
    envelope.gain.setValueAtTime(0, when);
    envelope.gain.linearRampToValueAtTime(velocity, when + (['flute','panflute'].includes(name) ? 0.035 : 0.006));
    const voice = { source, envelope, note, name, rate:source.playbackRate.value };
    // The token owns this live source until note-off; its release tail remains tracked separately.
    this.manualVoices.set(token, voice);
    source.onended = () => finishManualVoice(voice, token, this.manualVoices, this.retiringVoices);
    source.start(when,legato && loop ? loop.loopStart : 0);
  }

  manualNoteOff(token, quick = false) {
    this.pendingManualNotes.delete(token);
    const voice = this.manualVoices.get(token);
    if (!voice) return;
    this.manualVoices.delete(token);
    // Remove ownership immediately, but retain the voice until `onended` disconnects its release tail.
    this.retiringVoices.add(voice);
    const when = Tone.getContext().rawContext.currentTime;
    const release = quick ? 0.04 : MANUAL_RELEASE[voice.name] ?? 0.08;
    releaseManualVoice(voice,when,release);
  }

  setManualPitchBend(token, cents) {
    const voice=this.manualVoices.get(token);
    if(voice)voice.source.playbackRate.setTargetAtTime(voice.rate*2**(Math.max(-30,Math.min(30,cents))/1200),Tone.getContext().rawContext.currentTime,.025);
  }

  manualStrike(note, token, velocity = 0.65) {
    this.manualNoteOn(note, token, velocity);
    const voice = this.manualVoices.get(token);
    if (voice) {
      const when = Tone.getContext().rawContext.currentTime;
      voice.envelope.gain.setTargetAtTime(0, when + 0.35, 0.35);
      voice.source.stop(when + 2);
    }
  }

  stopManualVoices(instrumentName) {
    for(const [token,pending] of this.pendingManualNotes)if(!instrumentName||pending.instrument===instrumentName)this.pendingManualNotes.delete(token);
    for (const [token,voice] of [...this.manualVoices])if(!instrumentName||voice.name===instrumentName)this.manualNoteOff(token, true);
    const when=Tone.getContext().rawContext.currentTime;
    for(const voice of this.retiringVoices){
      if(!instrumentName||voice.name===instrumentName)releaseManualVoice(voice,when,.035);
    }
  }

  playPickup(name) {
    const time=Tone.now()+FADE_SECONDS+.01;
    const currentBar=Math.max(0,Math.floor(Tone.Transport.getTicksAtTime(time)/(Tone.Transport.PPQ*4)));
    const scheduled=this.scheduledBars.get(currentBar);
    const audible=this.harmonyPlan;
    const plan=scheduled?.plan??(audible?.bar===currentBar?audible:this.composition.planBar(currentBar,this.root,this.compositionOptions(name)));
    const root=plan?.root??this.root;
    const role=this.plannedRole(name,plan,{...this.active,[name]:true});
    const pool=compositionProfile(name,root,{...(name===this.manualInstrument?this.performanceSettings[name]:{}),role,degree:name==='drums'?0:plan?.currentChord.degree??0,genre:this.genre});
    const preferred=name===this.manualInstrument&&this.phrasePinned?this.equippedPhrase:plan?.phrases[name];
    const phrase=pool.find(candidate=>candidate.name===preferred?.name)??pool[0];
    if(!phrase)return;
    const [firstEvent] = phrase.events;
    if (firstEvent) this.playEvent(name, firstEvent, time,root);
  }

  ensureTransport() {
    if (!this.ready) return;
    if(this.tempoHeld||this.backgrounded||document.hidden)return;
    if(this.practiceSession)return;
    if (this.transportEvent === null) {
      // Initialization generations fence off callbacks left behind by a disposed audio graph.
      const generation = this.audioGeneration;
      this.transportEvent = Tone.Transport.scheduleRepeat(time => {
        if(this.ready&&generation===this.audioGeneration){
          // A tempo hold can suppress a downbeat within Tone's lookahead. Count
          // transport bars, not callbacks, so later notes never land in the past.
          const bar=Math.round(Tone.Transport.getTicksAtTime(time)/(Tone.Transport.PPQ*4));
          this.scheduleBar(time,bar);
        }
      }, BAR);
    }
    if (Tone.Transport.state !== 'started') Tone.Transport.start('+0.04');
  }

  clearPendingEvents(instrumentName) {
    for (const [id, name] of this.pendingEvents) {
      if (instrumentName && name !== instrumentName) continue;
      Tone.Transport.clear(id);
      this.pendingEvents.delete(id);
      this.pendingEventBars.delete(id);
    }
    if(!instrumentName){
      this.scheduledBars.clear();
      for(const node of Object.values(this.nodes)){
        node.tone?.frequency.cancelAndHoldAtTime(Tone.immediate());
        node.styleGain?.volume.cancelAndHoldAtTime(Tone.immediate());
      }
    }
  }

  refreshFutureBars() {
    const currentBar=Math.max(0,Math.floor(Tone.Transport.getTicksAtTime(Tone.immediate())/(Tone.Transport.PPQ*4)));
    const first=this.barIndex>0?currentBar+1:0;
    // Composition plans and queued audio events are invalidated together from the first inaudible bar.
    this.composition.invalidateFrom(first);
    const future=[...this.scheduledBars.values()].filter(scheduled=>scheduled.bar>=first).sort((firstBar,secondBar)=>firstBar.bar-secondBar.bar);
    if(future.length){
      for(const [id,bar] of this.pendingEventBars)if(bar>=first){Tone.Transport.clear(id);this.pendingEvents.delete(id);this.pendingEventBars.delete(id);}
      for(const node of Object.values(this.nodes))node.samplerVoices?.cancelFrom(future[0].time);
      for(const scheduled of future)this.scheduleBarEvents(scheduled.time,scheduled.bar);
    }
    const audible=this.harmonyPlan;
    if(audible){
      const next=this.scheduledBars.get(audible.bar+1)?.plan;
      const name=this.manualInstrument;
      const incompatible=name&&!compositionProfile(name,this.root,{...this.performanceSettings[name],role:this.plannedRole(name,audible),degree:name==='drums'?0:audible.nextChord.degree,genre:this.genre}).length;
      if(audible.root!==this.root||incompatible||(next&&JSON.stringify(next.currentChord)!==JSON.stringify(audible.nextChord)))this.onHarmonyChange?.(null);
    }
  }

  setTempo(value) {
    this.tempo=Math.max(40,Math.min(208,Math.round(Number(value)||BPM)));
    if(this.ready)Tone.Transport.bpm.value=this.tempo;
    return this.tempo;
  }

  getMetronomePhase() {
    return Tone.Transport.getTicksAtTime(Tone.immediate()) / Tone.Transport.PPQ;
  }

  setMetronomeSound(enabled) {
    this.metronomeSound=Boolean(enabled);
    if(!enabled)this.metronomeSynth?.triggerRelease();
    if(enabled)Tone.start().catch(console.error);
    this.ensureTransport();
  }

  holdTempo(held) {
    if(!this.ready||held===this.tempoHeld)return;
    this.tempoHeld=held;
    const practiceRun=this.practiceSession&&this.practiceRun;
    if(held){
      if(practiceRun){
        // A run may still be waiting for its initial count-in start. Cancel that
        // future start while held so it cannot begin underneath the tempo drag.
        practiceRun.waitingForStart=Tone.immediate()<practiceRun.startTime;
        practiceRun.resumeAfterHold=practiceRun.waitingForStart||Tone.Transport.state==='started';
        if(practiceRun.waitingForStart)practiceRun.resetCountIn();
      }
      if(practiceRun?.waitingForStart)Tone.Transport.stop();
      else Tone.Transport.pause();
      this.metronomeSynth.triggerRelease();
      this.stopManualVoices();
      this.manualAutoplayVersion++;
      this.onManualAutoplayEvent?.(null);
      for(const node of Object.values(this.nodes))node.gain.volume.rampTo(MIN_GAIN,.015);
    }else{
      for(const [name,node] of Object.entries(this.nodes)){
        const level=practiceRun?.partners.includes(name)?this.volumes[name]-6:this.active[name]||this.manualInstrument===name?this.effectiveVolume(name):MIN_GAIN;
        node.gain.volume.rampTo(this.backgrounded?MIN_GAIN:level,.025);
      }
      if(practiceRun?.resumeAfterHold&&!this.backgrounded&&!document.hidden){
        const when=Tone.now()+.04;
        if(practiceRun.waitingForStart){practiceRun.startTime=when;Tone.Transport.start(when,0);}
        else Tone.Transport.start(when);
        practiceRun.waitingForStart=false;practiceRun.resumeAfterHold=false;
      }
      this.ensureTransport();
    }
  }

  setManualAutoplay(enabled) {
    const name = this.manualInstrument;
    if (!name) return;
    if (enabled) this.stopManualVoices();
    this.setInstrumentActive(name, Boolean(enabled));
  }

  shouldSchedule(name) {
    if(this.practiceSession)return false;
    return this.active[name];
  }

  beginPractice(name) {
    if(this.practiceSession)return;
    this.practiceSession=capturePracticeSnapshot(this);
    this.stopPracticeRun();this.clearPendingEvents();this.stopManualVoices();
    this.applySceneKey(this.root);
    window.dispatchEvent(new Event('farmjam-input-reset'));
    for(const node of Object.values(this.nodes)){node.synth.releaseAll();node.gain.volume.value=MIN_GAIN;}
    Tone.Transport.stop();Tone.Transport.position=0;this.barIndex=0;this.beatIndex=0;
    this.composition.reset();this.harmonyPlan=null;this.onHarmonyChange?.(null);
    this.active=Object.fromEntries(this.instrumentNames.map(id=>[id,false]));
    this.metronomeSound=false;this.tempoHeld=false;
    this.setManualInstrument(name);
    this.nodes[name].gain.volume.value=this.effectiveVolume(name);
  }

  stopPracticeRun() {
    this.practiceRunVersion++;
    if(this.practiceRun)for(const id of this.practiceRun.ids)Tone.Transport.clear(id);
    this.practiceRun=null;
    if(this.practiceSession){
      Tone.Transport.stop();Tone.Transport.position=0;
      this.stopManualVoices();this.metronomeSynth?.triggerRelease();
      for(const [name,node] of Object.entries(this.nodes)){node.synth.releaseAll();if(name!==this.manualInstrument)node.gain.volume.value=MIN_GAIN;}
    }
  }

  switchPracticeInstrument(name) {
    if(!this.practiceSession)return;
    this.stopPracticeRun();window.dispatchEvent(new Event('farmjam-input-reset'));this.setManualInstrument(name);
  }

  startPracticeRun(phrase,accompaniment,onStep,onCycle,onBeat,onAccompaniment,{demo=false,single=false}={}) {
    if(!this.practiceSession||this.backgrounded)return null;
    this.stopPracticeRun();
    const version=this.practiceRunVersion;
    const ids=[];
    this.practiceRun={ids,partners:[]};
    const valid=()=>this.practiceSession&&version===this.practiceRunVersion&&!this.backgrounded&&!this.tempoHeld&&!document.hidden;
    const draw=(callback,time)=>Tone.Draw.schedule(()=>{if(valid()&&time>=this.practiceRun.startTime)callback();},time);
    const beatSeconds=60/this.tempo;
    const startTime=Tone.now()+.12;
    this.practiceRun.startTime=startTime;
    const ticksPerBeat=Tone.Transport.PPQ;
    const ticksPerBar=ticksPerBeat*4;
    // Phrase times become quarter-note beats, then Transport ticks; one bar is four beats.
    const phraseStartTick=ticksPerBar;
    const repeat=(callback,interval,start)=>ids.push(Tone.Transport.scheduleRepeat(time=>{
      if(valid()&&(!single||Tone.Transport.getTicksAtTime(time)<ticksPerBar*2))callback(time);
    },interval,start));
    let beatCount=0;
    let lastBeatTime=-Infinity;
    this.practiceRun.resetCountIn=()=>{beatCount=0;lastBeatTime=-Infinity;};
    repeat(time=>{
      if(time<=lastBeatTime+.001)return;
      lastBeatTime=time;
      const count=beatCount++;
      const countIn=count<4;
      const beat=countIn?count:(count-4)%4;
      const cycle=countIn?0:Math.floor((count-4)/4);
      if(!this.metronomeSound)this.metronomeSynth.triggerAttackRelease(beat===0?'C6':'G5',.035,time,.45);
      draw(()=>onBeat?.(beat,cycle,countIn),time);
    },'4n','0i');
    let cycle=0;
    repeat(time=>{
      const current=cycle++;
      draw(()=>onCycle?.(current),time);
    },'1m','1m');
    for(const [eventIndex,event] of phrase.events.entries()){
      const startTick=phraseStartTick+Math.round(beatOffset(event.time)*ticksPerBeat);
      let eventCycle=0;
      repeat(time=>{
        const current=eventCycle++;
        if(demo)this.playEvent(this.manualInstrument,event,time);
        draw(()=>onStep?.({...event,eventIndex,cycle:current,duration:Tone.Time(event.dur??'16n').toSeconds()*(event.gate??1)}),time);
      },'1m',`${startTick}i`);
    }
    if(accompaniment)this.schedulePracticePartners(phrase,repeat,draw,4,onAccompaniment);
    Tone.start().catch(console.error);Tone.Transport.start(startTime,0);
    return {startTime:startTime+4*beatSeconds,beatSeconds,startTick:phraseStartTick,beatTicks:ticksPerBeat,barTicks:ticksPerBar};
  }

  schedulePracticePartners(phrase,repeat,draw,start,onAccompaniment) {
    const partners=this.manualInstrument==='drums'?['piano','ukulele']:['drums',this.manualInstrument==='piano'?'ukulele':'piano'];
    this.practiceRun.partners=partners;
    for(const name of partners){
      this.nodes[name].gain.volume.value=this.volumes[name]-6;
      const pool=compositionProfile(name,this.root,{role:name==='drums'?'rhythm':'accompaniment',degree:name==='drums'?0:phrase.degree??0,genre:this.genre});
      for(const [index,motif] of pool.entries()){
        for(const event of motif.events){
          const tick=Math.round((start+index*4+beatOffset(event.time))*Tone.Transport.PPQ);
          repeat(time=>this.playEvent(name,event,time),`${pool.length}m`,`${tick}i`);
        }
        repeat(time=>draw(()=>onAccompaniment?.(name,index),time),`${pool.length}m`,`${(start+index*4)*Tone.Transport.PPQ}i`);
      }
    }
  }

  startGuidedPractice(kind,phrase,{onCue,onBeat,onResponse,onEnd}={}) {
    if(!this.practiceSession||this.backgrounded||this.tempoHeld||document.hidden)return null;
    this.stopPracticeRun();
    const run={ids:[],partners:[],startTime:Tone.now()+.12,resetCountIn(){}};
    this.practiceRun=run;
    const ppq=Tone.Transport.PPQ;
    const valid=()=>this.practiceRun===run&&!this.backgrounded&&!this.tempoHeld&&!document.hidden;
    const draw=(callback,time)=>Tone.Draw.schedule(()=>{if(valid()&&time>=run.startTime)callback();},time);
    const at=(beat,callback)=>run.ids.push(Tone.Transport.schedule(time=>{if(valid())callback(time);},`${Math.round(beat*ppq)}i`));
    const repeat=(callback,interval,start)=>run.ids.push(Tone.Transport.scheduleRepeat(time=>{if(valid())callback(time);},interval,start));
    const rhythm=kind==='rhythm';
    const responseBeat=6;
    if(kind==='band'){
      this.schedulePracticePartners(phrase,repeat,draw,0);
    }else{
      for(const [index,event] of phrase.events.entries()){
        at(beatOffset(event.time),time=>{
          this.playEvent(this.manualInstrument,event,time);
          draw(()=>onCue?.(index,event),time);
        });
      }
      if(rhythm){
        for(let beat=0;beat<2;beat++){
          at(4+beat,time=>{
            this.metronomeSynth.triggerAttackRelease(beat===0?'C6':'G5',.035,time,.42);
            draw(()=>onBeat?.(beat),time);
          });
        }
        at(responseBeat,time=>draw(()=>onResponse?.(),time));
      }
      const last=beatOffset(phrase.events.at(-1).time);
      at(rhythm?responseBeat+4:last+1,time=>draw(()=>onEnd?.(),time));
    }
    Tone.start().catch(console.error);
    Tone.Transport.start(run.startTime,0);
    return {responseTick:responseBeat*ppq,beatTicks:ppq};
  }

  practiceTime() {return Tone.immediate();}
  // Transport.ticks includes Tone's scheduling lookahead. Scoring and expiry
  // follow the current audio time instead of judging inputs a lookahead early.
  practiceTicks(time=Tone.immediate()) {
    // Stop/start commands take effect in Tone's lookahead. Until this run's
    // real start, the audio clock can still expose the previous run's ticks.
    if(this.practiceRun&&(this.practiceRun.waitingForStart||time<this.practiceRun.startTime))return 0;
    return Tone.Transport.getTicksAtTime(time);
  }

  endPractice() {
    const saved=this.practiceSession;if(!saved)return;
    const restored=restorePracticeSnapshot(saved);
    this.stopPracticeRun();this.onPracticeInput=null;this.onPracticeInterrupt=null;
    window.dispatchEvent(new Event('farmjam-input-reset'));
    this.practiceSession=null;this.active=restored.active;this.root=restored.root;this.metronomeSound=restored.metronomeSound;this.setTempo(restored.tempo);
    this.setManualInstrument(restored.manualInstrument);this.barIndex=0;this.beatIndex=0;
    this.composition.reset();this.harmonyPlan=null;this.onHarmonyChange?.(null);
    this.equippedPhrase=restored.equippedPhrase;this.phraseIdentity=restored.phraseIdentity;this.phrasePinned=restored.phrasePinned;
    for(const [name,node] of Object.entries(this.nodes))node.gain.volume.value=!this.backgrounded&&!this.tempoHeld&&(this.active[name]||name===this.manualInstrument)?this.effectiveVolume(name):MIN_GAIN;
    this.ensureTransport();
  }

  compositionRole(name,active=this.active) {
    const accompaniment=CHORD_INSTRUMENTS.filter(instrument=>active[instrument]).slice(0,2);
    return name==='drums'?'rhythm':accompaniment.includes(name)?'accompaniment':'melody';
  }

  plannedRole(name,plan,active=this.active) {
    return plan?.activeNames?.includes(name)?plan.roles[name]:this.compositionRole(name,active);
  }

  compositionOptions(extraName) {
    const active={...this.active,...(extraName?{[extraName]:true}:{})};
    const name=this.manualInstrument;
    if(this.phrasePinned&&name&&active[name]){
      const role=this.phrasePinned&&this.equippedPhrase?.role?this.equippedPhrase.role:this.plannedRole(name,this.harmonyPlan,active);
      const pool=compositionProfile(name,this.root,{...this.performanceSettings[name],role,genre:this.genre});
      if(this.equippedPhrase?.role!==role||!pool.some(phrase=>phrase.name===this.equippedPhrase?.name))this.phrasePinned=false;
    }
    return {active,manualInstrument:name,performanceSettings:name?{[name]:this.performanceSettings[name]}:{},phraseOverrides:this.phrasePinned&&name&&active[name]&&this.equippedPhrase?{[name]:{name:this.equippedPhrase.name,role:this.equippedPhrase.role}}:{},genre:this.genre,genreTransition:this.genreTransition};
  }

  selectPhrase(name,bar,_energy,root=this.root) {
    const options=this.compositionOptions(name);
    const plan=this.scheduledBars.get(bar)?.plan??(this.harmonyPlan?.bar===bar?this.harmonyPlan:null);
    const phraseRoot=plan?.root??root;
    const role=name===this.manualInstrument&&this.phrasePinned&&this.equippedPhrase?.role?this.equippedPhrase.role:this.plannedRole(name,plan,options.active);
    const settings=name===this.manualInstrument?this.performanceSettings[name]:{};
    let pool=compositionProfile(name,phraseRoot,{...settings,role,degree:name==='drums'?0:plan?.currentChord.degree??0,genre:this.genre});
    if(!pool.length)pool=compositionProfile(name,phraseRoot,{...settings,role,degree:0,genre:this.genre});
    const preferred=name===this.manualInstrument&&this.phrasePinned?this.equippedPhrase:plan?.phrases[name];
    const selected=pool.find(phrase=>phrase.name===preferred?.name)??pool[0];
    if(name===this.manualInstrument){
      this.equippedPhrase=selected;
      this.phraseIdentity=`${name}:${phraseRoot}:${this.performanceSettings[name]?.complexity??1.5}`;
    }
    return selected;
  }

  skipEquippedPhrase() {
    const name=this.manualInstrument;
    if(!name||!this.ready)return false;
    const bar=Math.max(0,Math.floor(Tone.Transport.getTicksAtTime(Tone.immediate())/(Tone.Transport.PPQ*4)));
    const root=this.scheduledBars.get(bar)?.root??this.root;
    const displayedName=this.equippedPhrase?.name;
    const current=this.selectPhrase(name,bar,undefined,root);
    const pool=compositionProfile(name,root,{...this.performanceSettings[name],role:current.role,degree:current.degree,genre:this.genre});
    if(pool.length<2)return false;
    const index=pool.findIndex(phrase=>phrase.name===(displayedName??current.name));
    this.equippedPhrase=pool[(index+1)%pool.length];
    this.phrasePinned=true;
    this.stopManualVoices();this.manualAutoplayVersion++;this.onManualAutoplayEvent?.(null);
    const wasActive=this.active[name];
    this.setInstrumentActive(name,true);
    if(wasActive)this.refreshFutureBars();
    return true;
  }

  updatePerformanceSettings(settings) {
    const name=this.manualInstrument;
    const changed=name&&(this.performanceSettings[name]?.complexity??1.5)!==(settings[name]?.complexity??1.5);
    this.performanceSettings=settings;
    if(changed){
      this.clearPendingEvents(name);this.nodes[name]?.synth.releaseAll();
      this.stopManualVoices();
      this.equippedPhrase=null;this.phraseIdentity=null;this.phrasePinned=false;
      this.manualAutoplayVersion++;this.onManualAutoplayEvent?.(null);
      this.refreshFutureBars();
    }
  }

  scheduleBar(time,bar=this.barIndex) {
    // The shared transport also drives practice; its rewinds must not advance
    // landscape composition history or queue landscape tone automation.
    if(this.practiceSession||this.backgrounded||this.tempoHeld)return;
    this.barIndex=bar+1;
    this.scheduleBarEvents(time,bar);
  }

  scheduleBarEvents(time,bar) {
    const root=this.root;
    this.barRoot=root;
    const plan=this.composition.planBar(bar,root,this.compositionOptions());
    if(this.genreTransition&&bar>=this.genreTransition.startBar+this.genreTransition.durationBars)this.genreTransition=null;
    const scheduled={time,root,bar,plan};
    this.applyPerformance(plan,time);
    this.scheduledBars.set(bar,scheduled);
    for(const index of this.scheduledBars.keys())if(index<bar-1)this.scheduledBars.delete(index);
    const version=this.playbackVersion;
    Tone.Draw.schedule(()=>{
      if(this.ready&&!this.backgrounded&&!this.tempoHeld&&version===this.playbackVersion&&this.scheduledBars.get(bar)===scheduled){
        this.applySceneKey(root);
        this.harmonyPlan=plan;
        this.onHarmonyChange?.(root===this.root?plan:null);
      }
    },time+(Tone.Draw.anticipation??.008)+.001);
    // Scheduled event IDs are indexed by bar so a replan can cancel only events at or after its boundary.
    const barPosition = bar * Tone.Transport.PPQ * 4;
    for (const name of this.instrumentNames) {
      if (!this.shouldSchedule(name)) continue;
      const selected = plan.phrases[name];
      if(name===this.manualInstrument)this.equippedPhrase=selected;
      const events = selected.events;
      for (const event of events) {
        const offset = Tone.Time(event.time).toTicks()+Math.round((event.swingOffset??0)*Tone.Transport.PPQ);
        if (offset === 0) {
          this.playEvent(name, event, time,root,scheduled);
          continue;
        }
        let id;
        id = Tone.Transport.scheduleOnce(at => {
          this.pendingEvents.delete(id);
          this.pendingEventBars.delete(id);
          if (!this.shouldSchedule(name)) return;
          this.playEvent(name, event, at,root,scheduled);
        }, `${barPosition + offset}i`);
        this.pendingEvents.set(id, name);
        this.pendingEventBars.set(id,bar);
      }
    }
  }

  playEvent(name, event, time,root=this.root,scheduled) {
    if(this.backgrounded||this.tempoHeld)return;
    if (name === this.manualInstrument && this.manualAutoplay) {
      const version = this.manualAutoplayVersion;
      Tone.Draw.schedule(() => {
        if ((!scheduled||this.scheduledBars.get(scheduled.bar)===scheduled)&&root===this.playbackRoot && this.manualAutoplay && version === this.manualAutoplayVersion && name === this.manualInstrument) this.onManualAutoplayEvent?.({...event, duration:Tone.Time(event.dur??'16n').toSeconds()*(event.gate??1)});
      }, time+(Tone.Draw.anticipation??.008)+.001);
    }
    const velocity = event.velocity ?? 0.55;
    const sampler = this.nodes[name].synth;
    if (name === 'drums') {
      sampler.triggerAttackRelease(DRUM_NOTES[event.note], DRUM_DURATIONS[event.note], time, velocity);
      return;
    }
    const notes = event.notes ?? [event.note];
    const signature=JSON.stringify([...notes].sort());
    if(this.playingNotes.get(name)!==signature){
      sampler.releaseAll(time);
      this.playingNotes.set(name,signature);
    }
    notes.forEach((note, index) => {
      const strumOffset = STRING_INSTRUMENTS[name] ? index * (name==='ukulele'?.012:.016) : 0;
      sampler.triggerAttackRelease(note, Tone.Time(event.dur).toSeconds()*(event.gate??1), time + strumOffset, velocity * (1 - index * 0.04));
    });
  }

  applyPerformance(plan,time) {
    for(const [name,settings] of Object.entries(plan.movement.performance)){
      const frequency=this.nodes[name]?.tone?.frequency;
      // Replanning replaces automation at the same boundary, including manual voices.
      if(frequency){
        frequency.cancelAndHoldAtTime(time);
        frequency.linearRampToValueAtTime(settings.cutoff,time+.12);
      }
      const gain=this.nodes[name]?.styleGain?.volume;
      if(gain){
        gain.cancelAndHoldAtTime(time);
        gain.linearRampToValueAtTime(Math.max(-2,Math.min(1.5,settings.gainDb??0)),time+.12);
      }
    }
  }

  playSceneSound(type) {
    if (!this.ready || document.hidden || !this.scenePlayers[type]) return;
    if(this.backgrounded){
      const version=this.playbackVersion;
      this.resumePlayback().then(()=>{if(!this.backgrounded&&!document.hidden&&version===this.playbackVersion)this.playSceneSound(type);});
      return;
    }
    Tone.start().catch(console.error);
    const voice = this.sceneVoices[type]++ % this.scenePlayers[type].length;
    const player = this.scenePlayers[type][voice];
    const when = Tone.immediate() + 0.015;
    if (type === 'water') {
      for (const previous of this.scenePlayers.water) {
        if (previous.state === 'started') previous.stop(Tone.immediate());
      }
    }
    if (player.state === 'started') player.stop(when);
    // Chrome can lose a fade on a silent channel and keep the old level. The channel
    // wakes with this sound, so state the level again.
    if (when > (this.sceneFadeEnds ?? 0)) this.sceneGain.volume.setValueAtTime(this.sceneVolume, when);
    player.start(when);
    const context = Tone.getContext().rawContext;
    const timestamp = context.getOutputTimestamp?.();
    const startsAt = timestamp?.performanceTime > 0
      ? timestamp.performanceTime + (when - timestamp.contextTime) * 1000
      : performance.now() + (when - context.currentTime + (context.outputLatency ?? 0)) * 1000;
    return { startsAt };
  }

  setSceneVolume(value) {
    this.sceneVolume = Math.max(-60, Math.min(0, Number(value)));
    if (!this.sceneGain) return;
    const { volume } = this.sceneGain;
    volume.rampTo(this.sceneVolume, FADE_SECONDS);
    this.sceneFadeEnds = volume.now() + FADE_SECONDS;
  }

  effectiveVolume(name) {
    const volume=this.volumes[name];
    return volume<=MIN_GAIN?MIN_GAIN:name===this.manualInstrument?Math.min(0,volume+3):volume;
  }

  setVolumes(volumes) {
    for (const name of this.instrumentNames) {
      if (volumes[name] == null || !this.nodes[name]) continue;
      this.volumes[name] = Number(volumes[name]);
      this.nodes[name].gain.volume.rampTo(!this.tempoHeld && !this.backgrounded && (this.active[name] || name === this.manualInstrument) ? this.effectiveVolume(name) : MIN_GAIN, FADE_SECONDS);
    }
  }

  dispose() {
    this.audioGeneration++;
    this.ready = false;
    this.updateAudioStatus();
    this.initPromise = null;
    const attempt = this.initializationAttempt;
    this.initializationAttempt = null;
    attempt?.resources.dispose();
    this.resumePromise = null;
    this.backgrounded = false;
    this.playingNotes.clear();
    this.composition.reset();this.barIndex=0;this.beatIndex=0;
    this.harmonyPlan=null;this.onHarmonyChange?.(null);this.onHarmonyChange=null;
    this.stopPracticeRun();this.practiceSession=null;this.onPracticeInput=null;this.onPracticeInterrupt=null;
    this.lifecycleCleanup?.();
    this.lifecycleCleanup=null;
    this.playbackVersion++;
    this.onMetronomeBeat = null;
    this.onActiveChange = null;
    this.onSceneKeyChange = null;
    this.manualAutoplayVersion++;
    this.onManualAutoplayEvent = null;
    this.stopManualVoices();
    for(const voice of this.retiringVoices)disconnectManualVoice(voice);
    this.clearPendingEvents();
    if (this.transportEvent !== null) Tone.Transport.clear(this.transportEvent);
    this.transportEvent = null;
    if(this.metronomeEvent!==null)Tone.Transport.clear(this.metronomeEvent);
    this.metronomeEvent=null;
    Tone.Transport.stop();
    this.resources?.dispose();
    this.resources = null;
    this.nodes = {};
    for(const key of ['metronomeSynth','scenePlayers','sceneBuffers','sceneVoices','sceneGain','reverb','master','limiter'])this[key]=null;
  }
}
