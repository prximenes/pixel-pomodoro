(() => {
  "use strict";

  const STATIONS = {
    lofi: {
      id: "lofi",
      title: "CH 01 · LO-FI CHUVA",
      subtitle: "Beats suaves + Rhodes jazz • 75 BPM",
    },
    piano: {
      id: "piano",
      title: "CH 02 · PIANO NOITE",
      subtitle: "Piano ambiente + pads quentes • sem bateria",
    },
    chiptune: {
      id: "chiptune",
      title: "CH 03 · 8-BIT CALMO",
      subtitle: "Chiptune nostálgico de estudo • 88 BPM",
    },
    nature: {
      id: "nature",
      title: "CH 04 · FOGUEIRA",
      subtitle: "Fogueira crepitante + brisa • foco puro",
    },
    library: {
      id: "library",
      title: "CH 05 · BIBLIOTECA",
      subtitle: "Páginas virando, lápis no papel e relógio",
    },
    ac: {
      id: "ac",
      title: "CH 06 · AR CONDICIONADO",
      subtitle: "Ar-condicionado de janela com disparo do compressor",
    },
  };

  function midiToFreq(midi) {
    return 440 * Math.pow(2, (midi - 69) / 12);
  }

  function pick(arr) {
    return arr[Math.floor(Math.random() * arr.length)];
  }

  const KEY_NAMES = ["C", "C#", "D", "Eb", "E", "F", "F#", "G", "Ab", "A", "Bb", "B"];

  // Curated chord progression banks (in C major / A minor, transposed dynamically per track)
  const LOFI_PROGS = [
    [
      { root: 53, notes: [60, 64, 67, 69] }, // Fmaj7
      { root: 52, notes: [59, 62, 67, 71] }, // Em7
      { root: 50, notes: [57, 60, 65, 69] }, // Dm7
      { root: 48, notes: [55, 59, 64, 67] }, // Cmaj7
    ],
    [
      { root: 50, notes: [57, 60, 64, 69] }, // Dm9
      { root: 55, notes: [59, 62, 65, 69] }, // G13
      { root: 48, notes: [55, 59, 62, 64] }, // Cmaj9
      { root: 57, notes: [60, 64, 67, 71] }, // Am9
    ],
    [
      { root: 57, notes: [60, 64, 67, 71] }, // Am9
      { root: 53, notes: [60, 64, 67, 69] }, // Fmaj7
      { root: 50, notes: [57, 60, 64, 67] }, // Dm11
      { root: 52, notes: [59, 62, 67, 71] }, // Em7
    ],
    [
      { root: 48, notes: [55, 59, 62, 64] }, // Cmaj9
      { root: 52, notes: [59, 62, 67, 71] }, // Em7
      { root: 57, notes: [60, 64, 67, 71] }, // Am9
      { root: 53, notes: [60, 64, 67, 69] }, // Fmaj7
    ],
    [
      { root: 53, notes: [57, 60, 64, 67] }, // Fmaj9
      { root: 55, notes: [59, 62, 64, 69] }, // G6/9
      { root: 52, notes: [59, 62, 67, 71] }, // Em7
      { root: 57, notes: [60, 64, 67, 71] }, // Am9
    ],
  ];

  const LOFI_GROOVES = [
    { kicks: [0, 10], altKicks: [7], snares: [4, 12], ghosts: [15], hatStep: 2 },
    { kicks: [0, 6, 10], altKicks: [14], snares: [4, 12], ghosts: [9], hatStep: 2 },
    { kicks: [0, 8, 10], altKicks: [3], snares: [4, 12], ghosts: [7, 15], hatStep: 2 },
    { kicks: [0, 11], altKicks: [6], snares: [4, 12], ghosts: [14], hatStep: 4 },
  ];

  const PIANO_PROGS = [
    [
      [57, 64, 67, 71, 74], // Am9
      [53, 60, 64, 69, 72], // Fmaj7
      [48, 55, 60, 64, 67], // Cmaj7
      [55, 62, 67, 71, 74], // Gmaj
    ],
    [
      [48, 55, 60, 62, 64], // Cmaj9
      [52, 59, 64, 67, 71], // Em7
      [53, 60, 64, 67, 69], // Fmaj9
      [50, 57, 60, 64, 69], // Dm9
    ],
    [
      [53, 60, 64, 69, 72], // Fmaj7
      [55, 62, 67, 69, 71], // G6
      [57, 64, 67, 71, 72], // Am7
      [52, 59, 62, 67, 71], // Em7
    ],
    [
      [50, 57, 60, 64, 69], // Dm9
      [57, 64, 67, 71, 74], // Am9
      [53, 60, 64, 67, 72], // Fmaj9
      [48, 55, 59, 62, 64], // Cmaj9
    ],
    [
      [57, 64, 69, 71, 76], // Amadd9
      [55, 62, 67, 71, 74], // G
      [53, 60, 65, 69, 72], // F
      [52, 59, 64, 67, 71], // Em7
    ],
  ];

  const PIANO_PATTERNS = [
    [0, 2, 3, 4, 2, 3, 1, 4],
    [0, 1, 2, 4, 3, 2, 1, 2],
    [0, 3, 2, 4, 1, 4, 2, 3],
    [0, 2, 4, 3, 2, 4, 1, 3],
  ];

  const CHIP_PROGS = [
    [
      { bass: 48, arp: [60, 64, 67, 72] }, // C
      { bass: 45, arp: [57, 60, 64, 69] }, // Am
      { bass: 41, arp: [53, 57, 60, 65] }, // F
      { bass: 43, arp: [55, 59, 62, 67] }, // G
    ],
    [
      { bass: 45, arp: [57, 60, 64, 67] }, // Am7
      { bass: 41, arp: [53, 57, 60, 64] }, // Fmaj7
      { bass: 48, arp: [60, 64, 67, 71] }, // Cmaj7
      { bass: 43, arp: [55, 59, 62, 67] }, // G
    ],
    [
      { bass: 41, arp: [53, 57, 60, 64] }, // Fmaj7
      { bass: 43, arp: [55, 59, 62, 67] }, // G
      { bass: 40, arp: [52, 55, 59, 64] }, // Em
      { bass: 45, arp: [57, 60, 64, 69] }, // Am
    ],
    [
      { bass: 48, arp: [60, 64, 67, 72] }, // C
      { bass: 43, arp: [55, 59, 62, 67] }, // G
      { bass: 45, arp: [57, 60, 64, 69] }, // Am
      { bass: 41, arp: [53, 57, 60, 65] }, // F
    ],
  ];

  const PENTATONIC_OFFSETS = [0, 2, 4, 7, 9, 12, 14, 16];

  class PixelRadioEngine {
    constructor() {
      this.ctx = null;
      this.masterGain = null;
      this.musicGain = null;
      this.delayNode = null;
      this.delayFeedback = null;
      this.delayWet = null;
      this.analyser = null;

      this.isPlaying = false;
      this.station = "lofi";
      this.masterVolume = 0.65;
      this.ambientLevels = {
        rain: 0.0,
        vinyl: 0.0,
        brown: 0.0,
      };

      this.schedulerId = null;
      this.nextStepTime = 0;
      this.stepIndex = 0;
      this.barIndex = 0;

      // Generative track state (evolves across sections & switches tracks automatically)
      this.trackCount = 0;
      this.track = null;
      this.trackHistory = [];
      this.onTrackChange = null;

      // Persistent ambient nodes
      this.ambientNodes = null;
      this.crackleTimer = null;
      this.fireTimer = null;
      this.fireNodes = null;
      this.libraryClockTimer = null;
      this.libraryEventTimer = null;
      this.acNodes = null;
      this.acKickTimer = null;
      this.acCycleTimer = null;
    }

    ensureContext() {
      if (this.ctx) {
        if (this.ctx.state === "suspended") {
          this.ctx.resume();
        }
        return;
      }

      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      this.ctx = new AudioCtx();

      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = this.masterVolume;

      this.analyser = this.ctx.createAnalyser();
      this.analyser.fftSize = 64;
      this.analyser.smoothingTimeConstant = 0.78;

      this.masterGain.connect(this.analyser);
      this.analyser.connect(this.ctx.destination);

      // Music bus with warm low-pass and gentle tape echo
      this.musicGain = this.ctx.createGain();
      this.musicGain.gain.value = 0.85;

      this.musicFilter = this.ctx.createBiquadFilter();
      this.musicFilter.type = "lowpass";
      this.musicFilter.frequency.value = 2600;
      this.musicFilter.Q.value = 0.7;

      this.delayNode = this.ctx.createDelay(1.2);
      this.delayNode.delayTime.value = 0.36;

      this.delayFeedback = this.ctx.createGain();
      this.delayFeedback.gain.value = 0.28;

      this.delayFilter = this.ctx.createBiquadFilter();
      this.delayFilter.type = "lowpass";
      this.delayFilter.frequency.value = 1400;

      this.delayWet = this.ctx.createGain();
      this.delayWet.gain.value = 0.22;

      this.musicGain.connect(this.musicFilter);
      this.musicFilter.connect(this.masterGain);

      this.musicFilter.connect(this.delayNode);
      this.delayNode.connect(this.delayFilter);
      this.delayFilter.connect(this.delayFeedback);
      this.delayFeedback.connect(this.delayNode);
      this.delayFilter.connect(this.delayWet);
      this.delayWet.connect(this.masterGain);

      // Shared noise buffer (3 seconds)
      this.noiseBuffer = this.createNoiseBuffer(3);
      this.brownBuffer = this.createBrownNoiseBuffer(4);
    }

    createNoiseBuffer(seconds) {
      const len = Math.floor(this.ctx.sampleRate * seconds);
      const buf = this.ctx.createBuffer(1, len, this.ctx.sampleRate);
      const data = buf.getChannelData(0);
      for (let i = 0; i < len; i++) {
        data[i] = Math.random() * 2 - 1;
      }
      return buf;
    }

    createBrownNoiseBuffer(seconds) {
      const len = Math.floor(this.ctx.sampleRate * seconds);
      const buf = this.ctx.createBuffer(1, len, this.ctx.sampleRate);
      const data = buf.getChannelData(0);
      let last = 0;
      for (let i = 0; i < len; i++) {
        const white = Math.random() * 2 - 1;
        last = (last + 0.02 * white) / 1.02;
        data[i] = last * 3.2;
      }
      return buf;
    }

    setupAmbientLayers() {
      if (this.ambientNodes) return;

      // Rain: bandpassed noise with subtle warmth
      const rainSrc = this.ctx.createBufferSource();
      rainSrc.buffer = this.noiseBuffer;
      rainSrc.loop = true;

      const rainFilter = this.ctx.createBiquadFilter();
      rainFilter.type = "bandpass";
      rainFilter.frequency.value = 1050;
      rainFilter.Q.value = 0.45;

      const rainLow = this.ctx.createBiquadFilter();
      rainLow.type = "lowpass";
      rainLow.frequency.value = 2200;

      const rainGain = this.ctx.createGain();
      rainGain.gain.value = this.ambientLevels.rain * 0.22;

      rainSrc.connect(rainFilter);
      rainFilter.connect(rainLow);
      rainLow.connect(rainGain);
      rainGain.connect(this.masterGain);
      rainSrc.start();

      // Vinyl hiss bed
      const vinylSrc = this.ctx.createBufferSource();
      vinylSrc.buffer = this.noiseBuffer;
      vinylSrc.loop = true;

      const vinylFilter = this.ctx.createBiquadFilter();
      vinylFilter.type = "highpass";
      vinylFilter.frequency.value = 2800;

      const vinylGain = this.ctx.createGain();
      vinylGain.gain.value = this.ambientLevels.vinyl * 0.032;

      vinylSrc.connect(vinylFilter);
      vinylFilter.connect(vinylGain);
      vinylGain.connect(this.masterGain);
      vinylSrc.start();

      // Brown noise bed
      const brownSrc = this.ctx.createBufferSource();
      brownSrc.buffer = this.brownBuffer;
      brownSrc.loop = true;

      const brownFilter = this.ctx.createBiquadFilter();
      brownFilter.type = "lowpass";
      brownFilter.frequency.value = 340;

      const brownGain = this.ctx.createGain();
      brownGain.gain.value = this.ambientLevels.brown * 0.32;

      brownSrc.connect(brownFilter);
      brownFilter.connect(brownGain);
      brownGain.connect(this.masterGain);
      brownSrc.start();

      this.ambientNodes = {
        rainSrc,
        rainGain,
        vinylSrc,
        vinylGain,
        brownSrc,
        brownGain,
      };

      // Sporadic vinyl crackle pops
      this.crackleTimer = window.setInterval(() => {
        if (!this.isPlaying || !this.ctx || this.ambientLevels.vinyl <= 0.02) return;
        if (Math.random() < 0.45) {
          this.triggerCrackle(this.ambientLevels.vinyl * 0.09);
        }
      }, 240);
    }

    teardownAmbientLayers() {
      if (this.crackleTimer) {
        clearInterval(this.crackleTimer);
        this.crackleTimer = null;
      }
      if (!this.ambientNodes) return;
      const { rainSrc, vinylSrc, brownSrc } = this.ambientNodes;
      [rainSrc, vinylSrc, brownSrc].forEach((node) => {
        try {
          node.stop();
          node.disconnect();
        } catch (_) {}
      });
      this.ambientNodes = null;
    }

    setupFireStation() {
      if (this.fireNodes || !this.ctx) return;

      // 1. Warm flickering flame roar (brown noise with slow organic LFO flutter)
      const flameSrc = this.ctx.createBufferSource();
      flameSrc.buffer = this.brownBuffer;
      flameSrc.loop = true;

      const flameLp = this.ctx.createBiquadFilter();
      flameLp.type = "lowpass";
      flameLp.frequency.value = 210;
      flameLp.Q.value = 0.8;

      const flameHp = this.ctx.createBiquadFilter();
      flameHp.type = "highpass";
      flameHp.frequency.value = 48;

      const flameGain = this.ctx.createGain();
      flameGain.gain.value = 0.22;

      // Asynchronous LFOs for realistic lapping flame motion
      const lfoFilter = this.ctx.createOscillator();
      lfoFilter.type = "sine";
      lfoFilter.frequency.value = 0.42;
      const lfoFilterDepth = this.ctx.createGain();
      lfoFilterDepth.gain.value = 65;
      lfoFilter.connect(lfoFilterDepth);
      lfoFilterDepth.connect(flameLp.frequency);
      lfoFilter.start();

      const lfoAmp = this.ctx.createOscillator();
      lfoAmp.type = "sine";
      lfoAmp.frequency.value = 1.65;
      const lfoAmpDepth = this.ctx.createGain();
      lfoAmpDepth.gain.value = 0.055;
      lfoAmp.connect(lfoAmpDepth);
      lfoAmpDepth.connect(flameGain.gain);
      lfoAmp.start();

      flameSrc.connect(flameLp);
      flameLp.connect(flameHp);
      flameHp.connect(flameGain);
      flameGain.connect(this.masterGain);
      flameSrc.start();

      // 2. Soft burning embers / bark sizzle bed
      const emberSrc = this.ctx.createBufferSource();
      emberSrc.buffer = this.brownBuffer;
      emberSrc.loop = true;

      const emberBp = this.ctx.createBiquadFilter();
      emberBp.type = "bandpass";
      emberBp.frequency.value = 780;
      emberBp.Q.value = 1.1;

      const emberGain = this.ctx.createGain();
      emberGain.gain.value = 0.06;

      emberSrc.connect(emberBp);
      emberBp.connect(emberGain);
      emberGain.connect(this.masterGain);
      emberSrc.start();

      this.fireNodes = { flameSrc, emberSrc, lfoFilter, lfoAmp };

      // 3. Organic non-periodic wood crackles, dry snaps (clusters), and warm sap pops
      const scheduleFireEvent = () => {
        if (!this.isPlaying || this.station !== "nature" || !this.ctx) return;
        const r = Math.random();
        if (r < 0.55) {
          const burst = 1 + (Math.random() < 0.45 ? 1 : 0) + (Math.random() < 0.2 ? 1 : 0);
          for (let i = 0; i < burst; i++) {
            this.triggerFireSnap(i * (0.016 + Math.random() * 0.036));
          }
        } else if (r < 0.80) {
          this.triggerFirePop();
        }
        const nextMs = 70 + Math.random() * 320;
        this.fireTimer = window.setTimeout(scheduleFireEvent, nextMs);
      };
      this.fireTimer = window.setTimeout(scheduleFireEvent, 120 + Math.random() * 180);
    }

    teardownFireStation() {
      if (this.fireTimer) {
        clearTimeout(this.fireTimer);
        this.fireTimer = null;
      }
      if (!this.fireNodes) return;
      [
        this.fireNodes.flameSrc,
        this.fireNodes.emberSrc,
        this.fireNodes.lfoFilter,
        this.fireNodes.lfoAmp,
      ].forEach((node) => {
        try {
          node.stop();
          node.disconnect();
        } catch (_) {}
      });
      this.fireNodes = null;
    }

    setupLibraryStation() {
      if (this.libraryClockTimer || !this.ctx) return;

      // Pure quiet library foley (no AC): gentle distant wall-clock tick + natural randomized events
      let tickToggle = false;
      this.libraryClockTimer = window.setInterval(() => {
        if (!this.isPlaying || this.station !== "library" || !this.ctx) return;
        tickToggle = !tickToggle;
        this.triggerClockTick(tickToggle);
      }, 1000);

      // Gentle welcome cue after ~0.8–1.6s, then truly organic random pauses (3.5s to 11s)
      const scheduleLibraryEvent = () => {
        if (!this.isPlaying || this.station !== "library" || !this.ctx) return;
        const r = Math.random();
        if (r < 0.44) {
          this.triggerPencilWrite();
        } else if (r < 0.84) {
          this.triggerPageTurn();
        } else {
          this.triggerBookPlace();
        }
        // Occasional quick follow-up (e.g. flipping two pages) or long peaceful silence
        const nextMs = Math.random() < 0.22
          ? 1200 + Math.random() * 1400
          : 3800 + Math.random() * 7500;
        this.libraryEventTimer = window.setTimeout(scheduleLibraryEvent, nextMs);
      };
      this.libraryEventTimer = window.setTimeout(scheduleLibraryEvent, 800 + Math.random() * 900);
    }

    teardownLibraryStation() {
      if (this.libraryClockTimer) {
        clearInterval(this.libraryClockTimer);
        this.libraryClockTimer = null;
      }
      if (this.libraryEventTimer) {
        clearTimeout(this.libraryEventTimer);
        this.libraryEventTimer = null;
      }
    }

    setupAcStation() {
      if (this.acNodes || !this.ctx) return;

      // 1. Very light, airy fan breeze (kept subtle so it never feels like harsh noise)
      const fanSrc = this.ctx.createBufferSource();
      fanSrc.buffer = this.brownBuffer;
      fanSrc.loop = true;

      const fanLp = this.ctx.createBiquadFilter();
      fanLp.type = "lowpass";
      fanLp.frequency.value = 380;
      fanLp.Q.value = 0.5;

      const fanHp = this.ctx.createBiquadFilter();
      fanHp.type = "highpass";
      fanHp.frequency.value = 110;

      const fanGain = this.ctx.createGain();
      fanGain.gain.value = 0.055;

      fanSrc.connect(fanLp);
      fanLp.connect(fanHp);
      fanHp.connect(fanGain);
      fanGain.connect(this.masterGain);
      fanSrc.start();

      // 2. Classic window-AC compressor "VUUUUUMMM" (60 Hz + 120 Hz + 180 Hz warm motor hum)
      const compFilter = this.ctx.createBiquadFilter();
      compFilter.type = "lowpass";
      compFilter.frequency.value = 230;
      compFilter.Q.value = 1.1;

      const compGain = this.ctx.createGain();
      compGain.gain.value = 0.004;

      const hum60 = this.ctx.createOscillator();
      hum60.type = "sine";
      hum60.frequency.value = 60;

      const hum120 = this.ctx.createOscillator();
      hum120.type = "triangle";
      hum120.frequency.value = 120;
      const g120 = this.ctx.createGain();
      g120.gain.value = 0.42;

      const hum180 = this.ctx.createOscillator();
      hum180.type = "sine";
      hum180.frequency.value = 180;
      const g180 = this.ctx.createGain();
      g180.gain.value = 0.14;

      hum60.connect(compFilter);
      hum120.connect(g120);
      g120.connect(compFilter);
      hum180.connect(g180);
      g180.connect(compFilter);

      compFilter.connect(compGain);
      compGain.connect(this.masterGain);

      hum60.start();
      hum120.start();
      hum180.start();

      let compressorOn = false;

      const playRelayClick = (now) => {
        const clickSrc = this.ctx.createBufferSource();
        clickSrc.buffer = this.noiseBuffer;
        const clickBp = this.ctx.createBiquadFilter();
        clickBp.type = "bandpass";
        clickBp.frequency.value = 2200;
        clickBp.Q.value = 4.0;
        const clickG = this.ctx.createGain();
        clickG.gain.setValueAtTime(0.06, now);
        clickG.gain.exponentialRampToValueAtTime(0.0001, now + 0.014);
        clickSrc.connect(clickBp);
        clickBp.connect(clickG);
        clickG.connect(this.masterGain);
        clickSrc.start(now, Math.random() * 2, 0.02);
      };

      const playStartupThump = (now) => {
        const thumpOsc = this.ctx.createOscillator();
        thumpOsc.type = "sine";
        thumpOsc.frequency.setValueAtTime(88, now);
        thumpOsc.frequency.exponentialRampToValueAtTime(46, now + 0.14);

        const thumpG = this.ctx.createGain();
        thumpG.gain.setValueAtTime(0.14, now);
        thumpG.gain.exponentialRampToValueAtTime(0.0001, now + 0.16);

        thumpOsc.connect(thumpG);
        thumpG.connect(this.masterGain);
        thumpOsc.start(now);
        thumpOsc.stop(now + 0.17);
      };

      const toggleCompressor = () => {
        if (!this.isPlaying || this.station !== "ac" || !this.ctx) return;
        const now = this.ctx.currentTime;
        compressorOn = !compressorOn;

        playRelayClick(now);

        if (compressorOn) {
          playStartupThump(now + 0.025);

          hum60.frequency.cancelScheduledValues(now);
          hum120.frequency.cancelScheduledValues(now);
          hum180.frequency.cancelScheduledValues(now);
          hum60.frequency.setValueAtTime(48, now + 0.03);
          hum60.frequency.exponentialRampToValueAtTime(60, now + 0.65);
          hum120.frequency.setValueAtTime(96, now + 0.03);
          hum120.frequency.exponentialRampToValueAtTime(120, now + 0.65);
          hum180.frequency.setValueAtTime(144, now + 0.03);
          hum180.frequency.exponentialRampToValueAtTime(180, now + 0.65);

          compGain.gain.cancelScheduledValues(now);
          compGain.gain.setTargetAtTime(0.072, now + 0.04, 0.22);
          fanGain.gain.setTargetAtTime(0.07, now + 0.05, 0.25);
        } else {
          hum60.frequency.cancelScheduledValues(now);
          hum120.frequency.cancelScheduledValues(now);
          hum180.frequency.cancelScheduledValues(now);
          hum60.frequency.setTargetAtTime(42, now, 0.28);
          hum120.frequency.setTargetAtTime(84, now, 0.28);
          hum180.frequency.setTargetAtTime(126, now, 0.28);

          compGain.gain.cancelScheduledValues(now);
          compGain.gain.setTargetAtTime(0.004, now, 0.32);
          fanGain.gain.setTargetAtTime(0.05, now, 0.3);
        }
      };

      // Natural, realistic window-AC cycling:
      // Initial kick-on after 4–8s, then stays ON for 55–105s and rests in quiet fan mode for 30–60s
      const scheduleNextAcToggle = () => {
        if (!this.isPlaying || this.station !== "ac" || !this.ctx) return;
        toggleCompressor();
        const waitMs = compressorOn
          ? 55000 + Math.random() * 50000 // Compressor runs 55s..105s
          : 30000 + Math.random() * 30000; // Fan-only rest 30s..60s
        this.acCycleTimer = window.setTimeout(scheduleNextAcToggle, waitMs);
      };
      this.acKickTimer = window.setTimeout(scheduleNextAcToggle, 4000 + Math.random() * 4000);

      this.acNodes = { fanSrc, hum60, hum120, hum180 };
    }

    teardownAcStation() {
      if (this.acKickTimer) {
        clearTimeout(this.acKickTimer);
        this.acKickTimer = null;
      }
      if (this.acCycleTimer) {
        clearTimeout(this.acCycleTimer);
        this.acCycleTimer = null;
      }
      if (!this.acNodes) return;
      [
        this.acNodes.fanSrc,
        this.acNodes.hum60,
        this.acNodes.hum120,
        this.acNodes.hum180,
      ].forEach((node) => {
        try {
          node.stop();
          node.disconnect();
        } catch (_) {}
      });
      this.acNodes = null;
    }

    triggerClockTick(isTick) {
      const now = this.ctx.currentTime;
      const src = this.ctx.createBufferSource();
      src.buffer = this.noiseBuffer;

      const bp = this.ctx.createBiquadFilter();
      bp.type = "bandpass";
      bp.frequency.value = isTick ? 860 : 710;
      bp.Q.value = 5.5;

      const g = this.ctx.createGain();
      g.gain.setValueAtTime(0.015, now);
      g.gain.exponentialRampToValueAtTime(0.0001, now + 0.018);

      src.connect(bp);
      bp.connect(g);
      g.connect(this.masterGain);
      src.start(now, Math.random() * 2, 0.025);
    }

    triggerPageTurn() {
      const now = this.ctx.currentTime;
      // Two-stage warm paper swish (lift + settle)
      const stages = [
        { offset: 0, dur: 0.22, fStart: 950, fMid: 2100, fEnd: 820, gain: 0.055 },
        { offset: 0.16, dur: 0.24, fStart: 1400, fMid: 1800, fEnd: 680, gain: 0.042 },
      ];
      stages.forEach((st) => {
        const t = now + st.offset;
        const src = this.ctx.createBufferSource();
        src.buffer = this.noiseBuffer;

        const bp = this.ctx.createBiquadFilter();
        bp.type = "bandpass";
        bp.frequency.setValueAtTime(st.fStart, t);
        bp.frequency.exponentialRampToValueAtTime(st.fMid, t + st.dur * 0.45);
        bp.frequency.exponentialRampToValueAtTime(st.fEnd, t + st.dur);
        bp.Q.value = 1.4;

        const lp = this.ctx.createBiquadFilter();
        lp.type = "lowpass";
        lp.frequency.value = 2600;

        const g = this.ctx.createGain();
        g.gain.setValueAtTime(0.0001, t);
        g.gain.linearRampToValueAtTime(st.gain, t + st.dur * 0.3);
        g.gain.exponentialRampToValueAtTime(0.0001, t + st.dur);

        src.connect(bp);
        bp.connect(lp);
        lp.connect(g);
        g.connect(this.masterGain);
        src.start(t, Math.random() * 1.5, st.dur + 0.04);
      });
    }

    triggerPencilWrite() {
      const now = this.ctx.currentTime;
      const strokes = 4 + Math.floor(Math.random() * 4);
      let cursor = now;
      for (let i = 0; i < strokes; i++) {
        const dur = 0.065 + Math.random() * 0.055;
        const src = this.ctx.createBufferSource();
        src.buffer = this.noiseBuffer;

        const bp = this.ctx.createBiquadFilter();
        bp.type = "bandpass";
        bp.frequency.setValueAtTime(1750 + Math.random() * 650, cursor);
        bp.frequency.linearRampToValueAtTime(2200 + Math.random() * 500, cursor + dur);
        bp.Q.value = 3.0;

        const g = this.ctx.createGain();
        g.gain.setValueAtTime(0.0001, cursor);
        g.gain.linearRampToValueAtTime(0.032 + Math.random() * 0.012, cursor + 0.014);
        g.gain.exponentialRampToValueAtTime(0.0001, cursor + dur);

        src.connect(bp);
        bp.connect(g);
        g.connect(this.masterGain);
        src.start(cursor, Math.random() * 2, dur + 0.02);

        cursor += dur + 0.04 + Math.random() * 0.06;
      }
    }

    triggerBookPlace() {
      const now = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      osc.type = "sine";
      osc.frequency.setValueAtTime(92, now);
      osc.frequency.exponentialRampToValueAtTime(48, now + 0.09);

      const g = this.ctx.createGain();
      g.gain.setValueAtTime(0.055, now);
      g.gain.exponentialRampToValueAtTime(0.0001, now + 0.11);

      osc.connect(g);
      g.connect(this.masterGain);
      osc.start(now);
      osc.stop(now + 0.12);
    }

    triggerCrackle(level) {
      const now = this.ctx.currentTime;
      const src = this.ctx.createBufferSource();
      src.buffer = this.noiseBuffer;

      const hp = this.ctx.createBiquadFilter();
      hp.type = "bandpass";
      hp.frequency.value = 3500 + Math.random() * 2500;
      hp.Q.value = 2.0;

      const g = this.ctx.createGain();
      g.gain.setValueAtTime(level * (0.4 + Math.random() * 0.6), now);
      g.gain.exponentialRampToValueAtTime(0.0001, now + 0.014);

      src.connect(hp);
      hp.connect(g);
      g.connect(this.masterGain);
      src.start(now, Math.random() * 2, 0.02);
    }

    triggerFireSnap(delayOffset = 0) {
      const now = this.ctx.currentTime + delayOffset;
      const src = this.ctx.createBufferSource();
      src.buffer = this.noiseBuffer;

      const bp = this.ctx.createBiquadFilter();
      bp.type = "bandpass";
      bp.frequency.value = 2600 + Math.random() * 3000;
      bp.Q.value = 4.2;

      const dur = 0.005 + Math.random() * 0.009;
      const g = this.ctx.createGain();
      const peak = 0.06 + Math.random() * 0.14;
      g.gain.setValueAtTime(peak, now);
      g.gain.exponentialRampToValueAtTime(0.0001, now + dur);

      src.connect(bp);
      bp.connect(g);
      g.connect(this.masterGain);
      src.start(now, Math.random() * 2, dur + 0.01);
    }

    triggerFirePop() {
      const now = this.ctx.currentTime;
      const src = this.ctx.createBufferSource();
      src.buffer = this.noiseBuffer;

      const bp = this.ctx.createBiquadFilter();
      bp.type = "bandpass";
      bp.frequency.setValueAtTime(950 + Math.random() * 700, now);
      bp.frequency.exponentialRampToValueAtTime(320, now + 0.032);
      bp.Q.value = 2.4;

      const dur = 0.02 + Math.random() * 0.018;
      const g = this.ctx.createGain();
      const peak = 0.07 + Math.random() * 0.09;
      g.gain.setValueAtTime(peak, now);
      g.gain.exponentialRampToValueAtTime(0.0001, now + dur);

      src.connect(bp);
      bp.connect(g);
      g.connect(this.masterGain);
      src.start(now, Math.random() * 2, dur + 0.015);
    }

    setVolume(v) {
      this.masterVolume = Math.max(0, Math.min(1, v));
      if (this.masterGain && this.ctx) {
        this.masterGain.gain.setTargetAtTime(this.masterVolume, this.ctx.currentTime, 0.04);
      }
    }

    setAmbient(name, v) {
      this.ambientLevels[name] = Math.max(0, Math.min(1, v));
      if (!this.ambientNodes || !this.ctx) return;
      const now = this.ctx.currentTime;
      if (name === "rain") {
        this.ambientNodes.rainGain.gain.setTargetAtTime(this.ambientLevels.rain * 0.22, now, 0.06);
      } else if (name === "vinyl") {
        this.ambientNodes.vinylGain.gain.setTargetAtTime(this.ambientLevels.vinyl * 0.032, now, 0.06);
      } else if (name === "brown") {
        this.ambientNodes.brownGain.gain.setTargetAtTime(this.ambientLevels.brown * 0.32, now, 0.06);
      }
    }

    isMusicalStation(id = this.station) {
      return id === "lofi" || id === "piano" || id === "chiptune";
    }

    generateTrack(stationId = this.station, pushHistory = false) {
      if (pushHistory && this.track && this.track.station === stationId) {
        this.trackHistory.push(this.track);
        if (this.trackHistory.length > 20) this.trackHistory.shift();
      }
      this.trackCount++;
      const transpose = pick([-4, -2, 0, 2, 3, 5]);
      const keyIdx = ((transpose % 12) + 12) % 12;
      const keyName = KEY_NAMES[keyIdx];

      if (stationId === "lofi") {
        const idxA = Math.floor(Math.random() * LOFI_PROGS.length);
        let idxB = Math.floor(Math.random() * LOFI_PROGS.length);
        if (idxB === idxA) idxB = (idxA + 1) % LOFI_PROGS.length;
        this.track = {
          number: this.trackCount,
          station: "lofi",
          transpose,
          keyName,
          bpm: 69 + Math.floor(Math.random() * 11), // 69..79 BPM
          progA: LOFI_PROGS[idxA],
          progB: LOFI_PROGS[idxB],
          groove: pick(LOFI_GROOVES),
          barsPerTrack: 24,
          melIdx: 2 + Math.floor(Math.random() * 3),
        };
      } else if (stationId === "piano") {
        const idxA = Math.floor(Math.random() * PIANO_PROGS.length);
        let idxB = Math.floor(Math.random() * PIANO_PROGS.length);
        if (idxB === idxA) idxB = (idxA + 1) % PIANO_PROGS.length;
        this.track = {
          number: this.trackCount,
          station: "piano",
          transpose,
          keyName,
          bpm: 54 + Math.floor(Math.random() * 14), // 54..67 BPM
          progA: PIANO_PROGS[idxA],
          progB: PIANO_PROGS[idxB],
          patA: pick(PIANO_PATTERNS),
          patB: pick(PIANO_PATTERNS),
          barsPerTrack: 20,
          melIdx: 3,
        };
      } else if (stationId === "chiptune") {
        const idxA = Math.floor(Math.random() * CHIP_PROGS.length);
        let idxB = Math.floor(Math.random() * CHIP_PROGS.length);
        if (idxB === idxA) idxB = (idxA + 1) % CHIP_PROGS.length;
        this.track = {
          number: this.trackCount,
          station: "chiptune",
          transpose,
          keyName,
          bpm: 80 + Math.floor(Math.random() * 15), // 80..94 BPM
          progA: CHIP_PROGS[idxA],
          progB: CHIP_PROGS[idxB],
          arpDir: pick(["up", "down", "bounce"]),
          barsPerTrack: 24,
          melIdx: 2,
          motif: this.createChipMotif(),
        };
      } else {
        this.track = null;
      }

      if (this.onTrackChange) {
        this.onTrackChange(this.getTrackInfo());
      }
    }

    createChipMotif() {
      // Generates a cozy 16-step melodic motif with natural rests
      const motif = new Array(16).fill(null);
      let idx = 2 + Math.floor(Math.random() * 3);
      for (let s = 0; s < 16; s += 2) {
        if (Math.random() < 0.62) {
          motif[s] = idx;
          const delta = pick([-2, -1, 0, 1, 1, 2]);
          idx = Math.max(0, Math.min(PENTATONIC_OFFSETS.length - 1, idx + delta));
        }
      }
      return motif;
    }

    getTrackInfo() {
      if (!this.track || !this.isMusicalStation()) return null;
      return {
        number: this.track.number,
        keyName: this.track.keyName,
        bpm: this.track.bpm,
      };
    }

    canPrevTrack() {
      return this.isMusicalStation() && this.trackHistory.length > 0;
    }

    prevTrack() {
      if (!this.canPrevTrack()) return;
      this.track = this.trackHistory.pop();
      this.stepIndex = 0;
      this.barIndex = 0;
      if (this.isPlaying && this.ctx) {
        this.nextStepTime = this.ctx.currentTime + 0.08;
      }
      if (this.onTrackChange) {
        this.onTrackChange(this.getTrackInfo());
      }
    }

    nextTrack() {
      if (!this.isMusicalStation()) return;
      this.stepIndex = 0;
      this.barIndex = 0;
      this.generateTrack(this.station, true);
      if (this.isPlaying && this.ctx) {
        this.nextStepTime = this.ctx.currentTime + 0.08;
      }
    }

    setStation(stationId) {
      if (!STATIONS[stationId]) return;
      this.station = stationId;
      this.stepIndex = 0;
      this.barIndex = 0;
      this.trackHistory = [];
      this.generateTrack(stationId, false);

      if (this.isPlaying) {
        this.applyStationProfile();
        if (stationId === "nature") {
          this.setupFireStation();
        } else {
          this.teardownFireStation();
        }
        if (stationId === "library") {
          this.setupLibraryStation();
        } else {
          this.teardownLibraryStation();
        }
        if (stationId === "ac") {
          this.setupAcStation();
        } else {
          this.teardownAcStation();
        }
      }
    }

    applyStationProfile() {
      if (!this.ctx) return;
      const now = this.ctx.currentTime;
      if (this.station === "lofi") {
        this.musicFilter.frequency.setTargetAtTime(1650, now, 0.08);
        this.delayNode.delayTime.setTargetAtTime(0.39, now, 0.08);
        this.delayWet.gain.setTargetAtTime(0.22, now, 0.08);
      } else if (this.station === "piano") {
        this.musicFilter.frequency.setTargetAtTime(2100, now, 0.08);
        this.delayNode.delayTime.setTargetAtTime(0.48, now, 0.08);
        this.delayWet.gain.setTargetAtTime(0.34, now, 0.08);
      } else if (this.station === "chiptune") {
        this.musicFilter.frequency.setTargetAtTime(2900, now, 0.08);
        this.delayNode.delayTime.setTargetAtTime(0.32, now, 0.08);
        this.delayWet.gain.setTargetAtTime(0.16, now, 0.08);
      } else {
        this.musicFilter.frequency.setTargetAtTime(1200, now, 0.08);
        this.delayWet.gain.setTargetAtTime(0.1, now, 0.08);
      }
    }

    start() {
      this.ensureContext();
      if (this.isPlaying) return;
      this.isPlaying = true;
      this.stepIndex = 0;
      this.barIndex = 0;
      if (!this.track || this.track.station !== this.station) {
        this.generateTrack(this.station);
      }
      this.nextStepTime = this.ctx.currentTime + 0.06;

      this.applyStationProfile();
      this.setupAmbientLayers();
      if (this.station === "nature") {
        this.setupFireStation();
      } else if (this.station === "library") {
        this.setupLibraryStation();
      } else if (this.station === "ac") {
        this.setupAcStation();
      }

      this.schedulerId = window.setInterval(() => this.scheduler(), 45);
    }

    stop() {
      if (!this.isPlaying) return;
      this.isPlaying = false;
      if (this.schedulerId) {
        clearInterval(this.schedulerId);
        this.schedulerId = null;
      }
      this.teardownAmbientLayers();
      this.teardownFireStation();
      this.teardownLibraryStation();
      this.teardownAcStation();
    }

    toggle() {
      if (this.isPlaying) {
        this.stop();
      } else {
        this.start();
      }
      return this.isPlaying;
    }

    getStepDuration() {
      const bpm = this.track && this.track.bpm ? this.track.bpm : 75;
      if (this.station === "lofi") return 60 / bpm / 4; // 16th note
      if (this.station === "piano") return 60 / bpm / 2; // 8th note
      if (this.station === "chiptune") return 60 / bpm / 4; // 16th note
      return 0.5;
    }

    scheduler() {
      if (!this.isPlaying || !this.ctx) return;
      const lookahead = 0.16;
      while (this.nextStepTime < this.ctx.currentTime + lookahead) {
        this.scheduleStep(this.stepIndex, this.barIndex, this.nextStepTime);
        const dur = this.getStepDuration();
        // Subtle swing on lofi 16ths
        const swing = this.station === "lofi" && this.stepIndex % 2 === 1 ? dur * 0.12 : 0;
        this.nextStepTime += dur + swing;
        this.stepIndex++;
        const stepsPerBar = this.station === "piano" ? 8 : 16;
        if (this.stepIndex >= stepsPerBar) {
          this.stepIndex = 0;
          this.barIndex++;
          if (this.track && this.isMusicalStation() && this.barIndex >= this.track.barsPerTrack) {
            this.barIndex = 0;
            this.generateTrack(this.station, true);
          }
        }
      }
    }

    scheduleStep(step, bar, time) {
      if (!this.track) return;
      if (this.station === "lofi") {
        this.playLofiStep(step, bar, time);
      } else if (this.station === "piano") {
        this.playPianoStep(step, bar, time);
      } else if (this.station === "chiptune") {
        this.playChiptuneStep(step, bar, time);
      }
    }

    nextStepwiseNote(baseMidi) {
      const delta = pick([-2, -1, -1, 0, 1, 1, 2]);
      this.track.melIdx = Math.max(
        0,
        Math.min(PENTATONIC_OFFSETS.length - 1, this.track.melIdx + delta)
      );
      return baseMidi + this.track.transpose + PENTATONIC_OFFSETS[this.track.melIdx];
    }

    // --- Station 1: Generative Lo-Fi Chillhop (Intro -> A -> B -> Breakdown -> A/B) ---
    playLofiStep(step, bar, time) {
      const tr = this.track;
      const isIntro = bar < 2;
      const isSectionB = (bar >= 8 && bar < 16);
      const isBreakdown = (bar >= 16 && bar < 20);
      const prog = isSectionB ? tr.progB : tr.progA;
      const chord = prog[bar % prog.length];
      const human = (Math.random() - 0.5) * 0.012;

      // Warm Rhodes chord on beat 1 (with subtle voicing/strum variation)
      if (step === 0) {
        const strum = isBreakdown ? 0.038 : 0.022;
        const vel = (isBreakdown ? 0.058 : 0.066) * (0.9 + Math.random() * 0.2);
        chord.notes.forEach((m, idx) => {
          this.playRhodesNote(midiToFreq(m + tr.transpose), time + idx * strum, 2.0, vel);
        });
        if (!isBreakdown || bar % 2 === 0) {
          this.playWarmBass(midiToFreq(chord.root + tr.transpose), time, 1.7, isBreakdown ? 0.12 : 0.16);
        }
      } else if ((step === 10 || (isSectionB && step === 6)) && Math.random() < 0.45) {
        // Gentle syncopated Rhodes comping
        chord.notes.slice(1).forEach((m, idx) => {
          this.playRhodesNote(midiToFreq(m + tr.transpose), time + idx * 0.016, 0.75, 0.036);
        });
      }

      // Organic stepwise top melody with breathing room
      const melSteps = isSectionB ? [2, 6, 10, 14] : [6, 12, 14];
      if (!isIntro && melSteps.includes(step) && Math.random() < (isBreakdown ? 0.45 : 0.34)) {
        const note = this.nextStepwiseNote(72);
        const dur = Math.random() < 0.4 ? 1.15 : 0.65;
        this.playRhodesNote(midiToFreq(note), time + Math.max(0, human), dur, 0.034 + Math.random() * 0.014);
      }

      // Living Lo-Fi drums (absent during intro & breakdown for natural breathing room)
      if (!isIntro && !isBreakdown) {
        const gr = tr.groove;
        const isFillBar = bar % 4 === 3;
        const tHit = Math.max(this.ctx.currentTime, time + human);

        if (gr.kicks.includes(step) || (bar % 2 === 1 && gr.altKicks.includes(step))) {
          this.playSoftKick(tHit);
        }
        if (gr.snares.includes(step)) {
          this.playSoftSnare(tHit);
        } else if (gr.ghosts.includes(step) && Math.random() < 0.45) {
          this.playSoftHat(tHit, 0.014);
        }
        if (isFillBar && (step === 14 || step === 15) && Math.random() < 0.6) {
          this.playSoftSnare(tHit);
        }
        if (step % gr.hatStep === 0 && Math.random() < 0.9) {
          const hatVel = (step % 4 === 0 ? 0.025 : 0.013) * (0.85 + Math.random() * 0.3);
          this.playSoftHat(tHit, hatVel);
        }
      }
    }

    // --- Station 2: Generative Piano Noturno (Ambient, evolving A/B/Sparse sections) ---
    playPianoStep(step, bar, time) {
      const tr = this.track;
      const isSectionB = bar >= 8 && bar < 16;
      const isSparse = bar >= 16;
      const prog = isSectionB ? tr.progB : tr.progA;
      const pat = isSectionB ? tr.patB : tr.patA;
      const chord = prog[bar % prog.length];

      if (step === 0) {
        // Lush sustained pad on chord change
        chord.slice(0, 3).forEach((m) => {
          this.playPadNote(midiToFreq(m + tr.transpose), time, 4.2, isSparse ? 0.042 : 0.032);
        });
        // Deep felt bass root
        this.playFeltPiano(midiToFreq(chord[0] + tr.transpose - 12), time, 2.8, 0.068);
      }

      // Evolving felt-piano arpeggio with rests & dynamic touch
      const playChance = isSparse ? 0.38 : (step % 2 === 0 ? 0.82 : 0.36);
      if (Math.random() < playChance) {
        const noteIdx = pat[step % pat.length];
        const octShift = isSectionB && Math.random() < 0.22 ? 12 : 0;
        const note = chord[noteIdx] + tr.transpose + octShift;
        const vel = (0.052 + Math.random() * 0.032) * (isSparse ? 0.85 : 1);
        const dur = 1.6 + Math.random() * 0.9;
        this.playFeltPiano(midiToFreq(note), time + Math.random() * 0.015, dur, vel);
      }

      // Occasional high contemplative melody note
      if ((step === 3 || step === 6) && Math.random() < 0.32) {
        const mel = this.nextStepwiseNote(72);
        this.playFeltPiano(midiToFreq(mel), time + 0.01, 2.2, 0.046);
      }
    }

    // --- Station 3: Generative 8-bit Calmo (Cozy RPG Town Chiptune) ---
    playChiptuneStep(step, bar, time) {
      const tr = this.track;
      const isSectionB = bar >= 8 && bar < 16;
      const isBridge = bar >= 16 && bar < 20;
      const prog = isSectionB ? tr.progB : tr.progA;
      const ch = prog[bar % prog.length];

      // Refresh motif softly when entering Section B so melody evolves
      if (bar === 8 && step === 0) {
        tr.motif = this.createChipMotif();
      }

      // Cozy triangle bass
      if (step === 0 || (step === 8 && !isBridge) || (isSectionB && step === 12 && Math.random() < 0.5)) {
        const bassMidi = ch.bass + tr.transpose + (step === 12 ? 7 : 0);
        this.playChipNote(midiToFreq(bassMidi), time, 0.48, "triangle", 0.13);
      }

      // Gentle 8-bit arpeggio (direction varies per track: up, down, bounce)
      if (step % 2 === 0 && (!isBridge || step % 4 === 0)) {
        const idxRaw = (step / 2) % 4;
        const bounceMap = [0, 1, 2, 3, 2, 1, 0, 1];
        const arpIdx =
          tr.arpDir === "down"
            ? 3 - idxRaw
            : tr.arpDir === "bounce"
              ? bounceMap[(step / 2) % bounceMap.length]
              : idxRaw;
        const note = ch.arp[arpIdx] + tr.transpose;
        this.playChipNote(midiToFreq(note), time, 0.21, "square", isBridge ? 0.018 : 0.022);
      }

      // Evolving cozy melody (uses generated motif + subtle variations)
      if (!isBridge) {
        const motifIdx = tr.motif[step];
        if (motifIdx !== null && (bar % 2 === 0 || Math.random() < 0.55)) {
          const varShift = bar % 4 === 3 && Math.random() < 0.4 ? pick([-1, 1]) : 0;
          const safeIdx = Math.max(0, Math.min(PENTATONIC_OFFSETS.length - 1, motifIdx + varShift));
          const melMidi = 72 + tr.transpose + PENTATONIC_OFFSETS[safeIdx];
          this.playChipNote(midiToFreq(melMidi), time, 0.26, "triangle", 0.052);
        }
      }
    }

    // --- Instrument Voices ---
    playRhodesNote(freq, time, dur, gainLevel) {
      const osc1 = this.ctx.createOscillator();
      const osc2 = this.ctx.createOscillator();
      osc1.type = "sine";
      osc2.type = "triangle";
      osc1.frequency.setValueAtTime(freq, time);
      osc2.frequency.setValueAtTime(freq * 1.002, time);

      const g = this.ctx.createGain();
      g.gain.setValueAtTime(0.0001, time);
      g.gain.linearRampToValueAtTime(gainLevel, time + 0.03);
      g.gain.exponentialRampToValueAtTime(gainLevel * 0.45, time + dur * 0.55);
      g.gain.exponentialRampToValueAtTime(0.0001, time + dur);

      const g2 = this.ctx.createGain();
      g2.gain.value = 0.28;

      osc1.connect(g);
      osc2.connect(g2);
      g2.connect(g);
      g.connect(this.musicGain);

      osc1.start(time);
      osc2.start(time);
      osc1.stop(time + dur + 0.05);
      osc2.stop(time + dur + 0.05);
    }

    playWarmBass(freq, time, dur, gainLevel) {
      const osc = this.ctx.createOscillator();
      osc.type = "sine";
      osc.frequency.setValueAtTime(freq, time);

      const g = this.ctx.createGain();
      g.gain.setValueAtTime(0.0001, time);
      g.gain.linearRampToValueAtTime(gainLevel, time + 0.025);
      g.gain.exponentialRampToValueAtTime(0.0001, time + dur);

      osc.connect(g);
      g.connect(this.musicGain);
      osc.start(time);
      osc.stop(time + dur + 0.04);
    }

    playFeltPiano(freq, time, dur, gainLevel) {
      const osc = this.ctx.createOscillator();
      osc.type = "triangle";
      osc.frequency.setValueAtTime(freq, time);

      const lp = this.ctx.createBiquadFilter();
      lp.type = "lowpass";
      lp.frequency.setValueAtTime(1400, time);
      lp.frequency.exponentialRampToValueAtTime(520, time + dur);

      const g = this.ctx.createGain();
      g.gain.setValueAtTime(0.0001, time);
      g.gain.linearRampToValueAtTime(gainLevel, time + 0.025);
      g.gain.exponentialRampToValueAtTime(0.0001, time + dur);

      osc.connect(lp);
      lp.connect(g);
      g.connect(this.musicGain);
      osc.start(time);
      osc.stop(time + dur + 0.04);
    }

    playPadNote(freq, time, dur, gainLevel) {
      const osc = this.ctx.createOscillator();
      osc.type = "sine";
      osc.frequency.setValueAtTime(freq, time);

      const g = this.ctx.createGain();
      g.gain.setValueAtTime(0.0001, time);
      g.gain.linearRampToValueAtTime(gainLevel, time + 0.85);
      g.gain.linearRampToValueAtTime(gainLevel * 0.7, time + dur - 0.8);
      g.gain.exponentialRampToValueAtTime(0.0001, time + dur);

      osc.connect(g);
      g.connect(this.musicGain);
      osc.start(time);
      osc.stop(time + dur + 0.06);
    }

    playChipNote(freq, time, dur, wave, gainLevel) {
      const osc = this.ctx.createOscillator();
      osc.type = wave;
      osc.frequency.setValueAtTime(freq, time);

      const g = this.ctx.createGain();
      g.gain.setValueAtTime(0.0001, time);
      g.gain.linearRampToValueAtTime(gainLevel, time + 0.01);
      g.gain.exponentialRampToValueAtTime(0.0001, time + dur);

      osc.connect(g);
      g.connect(this.musicGain);
      osc.start(time);
      osc.stop(time + dur + 0.03);
    }

    playSoftKick(time) {
      const osc = this.ctx.createOscillator();
      osc.type = "sine";
      osc.frequency.setValueAtTime(118, time);
      osc.frequency.exponentialRampToValueAtTime(42, time + 0.12);

      const g = this.ctx.createGain();
      g.gain.setValueAtTime(0.24, time);
      g.gain.exponentialRampToValueAtTime(0.0001, time + 0.16);

      osc.connect(g);
      g.connect(this.musicGain);
      osc.start(time);
      osc.stop(time + 0.18);
    }

    playSoftSnare(time) {
      const src = this.ctx.createBufferSource();
      src.buffer = this.noiseBuffer;

      const bp = this.ctx.createBiquadFilter();
      bp.type = "bandpass";
      bp.frequency.value = 1100;
      bp.Q.value = 0.8;

      const g = this.ctx.createGain();
      g.gain.setValueAtTime(0.085, time);
      g.gain.exponentialRampToValueAtTime(0.0001, time + 0.11);

      src.connect(bp);
      bp.connect(g);
      g.connect(this.musicGain);
      src.start(time, Math.random(), 0.13);
    }

    playSoftHat(time, level) {
      const src = this.ctx.createBufferSource();
      src.buffer = this.noiseBuffer;

      const hp = this.ctx.createBiquadFilter();
      hp.type = "highpass";
      hp.frequency.value = 4800;

      const g = this.ctx.createGain();
      g.gain.setValueAtTime(level, time);
      g.gain.exponentialRampToValueAtTime(0.0001, time + 0.035);

      src.connect(hp);
      hp.connect(g);
      g.connect(this.musicGain);
      src.start(time, Math.random(), 0.045);
    }

    // 8-bit Pomodoro completion chime
    playAlarm() {
      this.ensureContext();
      const now = this.ctx.currentTime + 0.02;
      const notes = [523.25, 659.25, 783.99, 1046.5];
      notes.forEach((freq, i) => {
        const osc = this.ctx.createOscillator();
        osc.type = "square";
        osc.frequency.setValueAtTime(freq, now + i * 0.12);

        const lp = this.ctx.createBiquadFilter();
        lp.type = "lowpass";
        lp.frequency.value = 2400;

        const g = this.ctx.createGain();
        g.gain.setValueAtTime(0.0001, now + i * 0.12);
        g.gain.linearRampToValueAtTime(0.11, now + i * 0.12 + 0.015);
        g.gain.exponentialRampToValueAtTime(0.0001, now + i * 0.12 + 0.24);

        osc.connect(lp);
        lp.connect(g);
        g.connect(this.ctx.destination);
        osc.start(now + i * 0.12);
        osc.stop(now + i * 0.12 + 0.26);
      });
    }

    // 8-bit RPG Victory Fanfare for completing a full 4-pomodoro cycle
    playVictoryFanfare() {
      this.ensureContext();
      const now = this.ctx.currentTime + 0.02;
      const melody = [
        { f: 523.25, t: 0.00, d: 0.12 }, // C5
        { f: 659.25, t: 0.11, d: 0.12 }, // E5
        { f: 783.99, t: 0.22, d: 0.12 }, // G5
        { f: 1046.5, t: 0.34, d: 0.24 }, // C6
        { f: 783.99, t: 0.60, d: 0.12 }, // G5
        { f: 1046.5, t: 0.74, d: 0.52 }, // C6 (sustained)
      ];
      melody.forEach((n) => {
        const osc = this.ctx.createOscillator();
        osc.type = "square";
        osc.frequency.setValueAtTime(n.f, now + n.t);

        const sub = this.ctx.createOscillator();
        sub.type = "triangle";
        sub.frequency.setValueAtTime(n.f / 2, now + n.t);

        const lp = this.ctx.createBiquadFilter();
        lp.type = "lowpass";
        lp.frequency.value = 2600;

        const g = this.ctx.createGain();
        g.gain.setValueAtTime(0.0001, now + n.t);
        g.gain.linearRampToValueAtTime(0.095, now + n.t + 0.015);
        g.gain.exponentialRampToValueAtTime(0.0001, now + n.t + n.d);

        osc.connect(lp);
        sub.connect(lp);
        lp.connect(g);
        g.connect(this.ctx.destination);

        osc.start(now + n.t);
        sub.start(now + n.t);
        osc.stop(now + n.t + n.d + 0.04);
        sub.stop(now + n.t + n.d + 0.04);
      });
    }

    // Soft 8-bit jump sound for break mini-game
    playJumpSfx() {
      this.ensureContext();
      const now = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      osc.type = "triangle";
      osc.frequency.setValueAtTime(340, now);
      osc.frequency.exponentialRampToValueAtTime(680, now + 0.09);

      const g = this.ctx.createGain();
      g.gain.setValueAtTime(0.06, now);
      g.gain.exponentialRampToValueAtTime(0.0001, now + 0.11);

      osc.connect(g);
      g.connect(this.ctx.destination);
      osc.start(now);
      osc.stop(now + 0.12);
    }

    // Soft 8-bit bump sound on game over
    playHitSfx() {
      this.ensureContext();
      const now = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      osc.type = "square";
      osc.frequency.setValueAtTime(190, now);
      osc.frequency.exponentialRampToValueAtTime(75, now + 0.16);

      const lp = this.ctx.createBiquadFilter();
      lp.type = "lowpass";
      lp.frequency.value = 900;

      const g = this.ctx.createGain();
      g.gain.setValueAtTime(0.07, now);
      g.gain.exponentialRampToValueAtTime(0.0001, now + 0.18);

      osc.connect(lp);
      lp.connect(g);
      g.connect(this.ctx.destination);
      osc.start(now);
      osc.stop(now + 0.19);
    }

    getSpectrum(bins) {
      if (!this.analyser || !this.isPlaying) {
        return new Uint8Array(bins);
      }
      const data = new Uint8Array(this.analyser.frequencyBinCount);
      this.analyser.getByteFrequencyData(data);
      const out = new Uint8Array(bins);
      for (let i = 0; i < bins; i++) {
        out[i] = data[Math.min(i, data.length - 1)];
      }
      return out;
    }
  }

  window.PIXEL_STATIONS = STATIONS;
  window.PixelRadioEngine = PixelRadioEngine;
})();
