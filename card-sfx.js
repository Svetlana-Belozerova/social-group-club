(function () {
  'use strict';

  const STORAGE_KEY = 'dns_club_card_sfx_muted';

  const REVEAL_CHORDS = {
    keyboard: [587.33, 739.99, 880.00, 1108.73, 1318.51, 1760.00], // Fiery Dmaj9
    ten: [523.25, 659.25, 783.99, 987.77, 1174.66, 1567.98],      // Royal Cmaj9
    twilight: [440.00, 554.37, 659.25, 830.61, 987.77, 1318.51],  // Astral A-lydian
    helper: [392.00, 493.88, 587.33, 739.99, 880.00],             // Uplifting Gmaj9
    editor: [523.25, 659.25, 783.99, 987.77, 1318.51],            // Luminous F-lydian
    legendary: [523.25, 659.25, 783.99, 987.77, 1174.66, 1567.98],
    epic: [440.00, 554.37, 659.25, 830.61, 987.77, 1318.51],
    rare: [392.00, 493.88, 587.33, 739.99, 880.00],
    common: [329.63, 392.00, 493.88, 659.25],
    locked: [392.00, 466.16, 587.33]                              // Muted glass triad
  };

  let muted = false;
  try {
    muted = localStorage.getItem(STORAGE_KEY) === '1';
  } catch {}

  let ctx = null;
  let masterBus = null;
  let compressor = null;
  let noiseBuffer = null;
  let activeSession = null;

  function isMuted() {
    return muted;
  }

  function setMuted(val) {
    muted = Boolean(val);
    try {
      localStorage.setItem(STORAGE_KEY, muted ? '1' : '0');
    } catch {}
    if (muted && activeSession) {
      activeSession.stop();
    }
    return muted;
  }

  function toggleMuted() {
    return setMuted(!muted);
  }

  function createImpulseResponse(audioCtx, durationSec = 2.1, decay = 2.8) {
    const rate = audioCtx.sampleRate;
    const length = Math.max(1, Math.floor(rate * durationSec));
    const ir = audioCtx.createBuffer(2, length, rate);
    for (let ch = 0; ch < 2; ch++) {
      const data = ir.getChannelData(ch);
      let lp = 0;
      for (let i = 0; i < length; i++) {
        const t = i / length;
        const env = Math.pow(1 - t, decay) * (1 - Math.exp(-i / (rate * 0.012)));
        const white = Math.random() * 2 - 1;
        // Gentle low-pass smoothing for silky concert hall tail
        lp = lp * 0.72 + white * 0.28;
        data[i] = lp * env * 0.65;
      }
    }
    return ir;
  }

  function createNoiseBuffer(audioCtx, durationSec = 2.0) {
    const rate = audioCtx.sampleRate;
    const length = Math.max(1, Math.floor(rate * durationSec));
    const buf = audioCtx.createBuffer(2, length, rate);
    for (let ch = 0; ch < 2; ch++) {
      const data = buf.getChannelData(ch);
      let b0 = 0;
      let b1 = 0;
      for (let i = 0; i < length; i++) {
        const w = Math.random() * 2 - 1;
        b0 = 0.85 * b0 + w * 0.15;
        b1 = 0.55 * b1 + w * 0.45;
        data[i] = (w * 0.55 + b0 * 0.25 + b1 * 0.20) * 0.85;
      }
    }
    return buf;
  }

  function ensureContext() {
    if (ctx) return ctx;
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return null;

    try {
      ctx = new AudioCtx();

      compressor = ctx.createDynamicsCompressor();
      compressor.threshold.setValueAtTime(-12, ctx.currentTime);
      compressor.knee.setValueAtTime(18, ctx.currentTime);
      compressor.ratio.setValueAtTime(4, ctx.currentTime);
      compressor.attack.setValueAtTime(0.004, ctx.currentTime);
      compressor.release.setValueAtTime(0.18, ctx.currentTime);
      compressor.connect(ctx.destination);

      masterBus = ctx.createGain();
      masterBus.gain.setValueAtTime(0.85, ctx.currentTime);

      const dryGain = ctx.createGain();
      dryGain.gain.setValueAtTime(0.78, ctx.currentTime);
      masterBus.connect(dryGain);
      dryGain.connect(compressor);

      try {
        const wetSend = ctx.createGain();
        wetSend.gain.setValueAtTime(0.42, ctx.currentTime);
        const convolver = ctx.createConvolver();
        convolver.buffer = createImpulseResponse(ctx, 2.1, 2.8);
        masterBus.connect(wetSend);
        wetSend.connect(convolver);
        convolver.connect(compressor);
      } catch {
        // Fallback cleanly to dry chain if ConvolverNode is unavailable
      }

      noiseBuffer = createNoiseBuffer(ctx, 2.0);
    } catch {
      ctx = null;
      masterBus = null;
      return null;
    }

    return ctx;
  }

  function unlock() {
    if (muted) return false;
    const audioCtx = ensureContext();
    if (!audioCtx) return false;
    if (audioCtx.state === 'suspended') {
      try {
        audioCtx.resume().catch(() => {});
      } catch {}
    }
    return true;
  }

  function createPanNode(audioCtx, pan) {
    if (typeof audioCtx.createStereoPanner === 'function') {
      const p = audioCtx.createStereoPanner();
      p.pan.setValueAtTime(Math.max(-1, Math.min(1, pan || 0)), audioCtx.currentTime);
      return p;
    }
    return null;
  }

  function playChimeNote(dest, freq, startTime, duration, volume, pan = 0, brightness = 1.0) {
    if (!ctx || !dest || volume <= 0.0001) return;

    const noteOut = ctx.createGain();
    noteOut.gain.setValueAtTime(1, startTime);

    const panner = createPanNode(ctx, pan);
    if (panner) {
      noteOut.connect(panner);
      panner.connect(dest);
    } else {
      noteOut.connect(dest);
    }

    const detuneCents = (pan || 0) * 3.5;

    // 1. Fundamental sine
    const osc1 = ctx.createOscillator();
    const g1 = ctx.createGain();
    osc1.type = 'sine';
    osc1.frequency.setValueAtTime(freq, startTime);
    osc1.detune.setValueAtTime(-detuneCents, startTime);
    g1.gain.setValueAtTime(0.0001, startTime);
    g1.gain.linearRampToValueAtTime(volume, startTime + 0.006);
    g1.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);
    osc1.connect(g1);
    g1.connect(noteOut);
    osc1.start(startTime);
    osc1.stop(startTime + duration + 0.03);

    // 2. Gentle 2nd harmonic
    const osc2 = ctx.createOscillator();
    const g2 = ctx.createGain();
    osc2.type = 'sine';
    osc2.frequency.setValueAtTime(freq * 2, startTime);
    osc2.detune.setValueAtTime(detuneCents, startTime);
    g2.gain.setValueAtTime(0.0001, startTime);
    g2.gain.linearRampToValueAtTime(volume * 0.24 * brightness, startTime + 0.005);
    g2.gain.exponentialRampToValueAtTime(0.0001, startTime + duration * 0.58);
    osc2.connect(g2);
    g2.connect(noteOut);
    osc2.start(startTime);
    osc2.stop(startTime + duration * 0.62 + 0.03);

    // 3. Delicate celesta / bell overtone (2.756x)
    const osc3 = ctx.createOscillator();
    const g3 = ctx.createGain();
    osc3.type = 'sine';
    osc3.frequency.setValueAtTime(freq * 2.756, startTime);
    g3.gain.setValueAtTime(0.0001, startTime);
    g3.gain.linearRampToValueAtTime(volume * 0.085 * brightness, startTime + 0.004);
    g3.gain.exponentialRampToValueAtTime(0.0001, startTime + Math.min(0.45, duration * 0.28));
    osc3.connect(g3);
    g3.connect(noteOut);
    osc3.start(startTime);
    osc3.stop(startTime + Math.min(0.5, duration * 0.32) + 0.03);
  }

  function playWhoosh(dest, startTime, duration, freqFrom, freqPeak, freqTo, q, volume) {
    if (!ctx || !dest || !noiseBuffer || volume <= 0.0001) return;

    const src = ctx.createBufferSource();
    src.buffer = noiseBuffer;
    src.loop = true;

    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.Q.setValueAtTime(q, startTime);
    filter.frequency.setValueAtTime(freqFrom, startTime);
    filter.frequency.exponentialRampToValueAtTime(Math.max(40, freqPeak), startTime + duration * 0.42);
    filter.frequency.exponentialRampToValueAtTime(Math.max(40, freqTo), startTime + duration);

    const env = ctx.createGain();
    env.gain.setValueAtTime(0.0001, startTime);
    env.gain.linearRampToValueAtTime(volume, startTime + duration * 0.32);
    env.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);

    src.connect(filter);
    filter.connect(env);
    env.connect(dest);

    src.start(startTime);
    src.stop(startTime + duration + 0.03);
  }

  function playCardSnap(dest, startTime, volumeScale = 1) {
    if (!ctx || !dest) return;

    // 18ms crisp high-pass paper/card snap transient
    if (noiseBuffer) {
      const src = ctx.createBufferSource();
      src.buffer = noiseBuffer;
      const hp = ctx.createBiquadFilter();
      hp.type = 'highpass';
      hp.frequency.setValueAtTime(2600, startTime);
      const env = ctx.createGain();
      env.gain.setValueAtTime(0.0001, startTime);
      env.gain.linearRampToValueAtTime(0.18 * volumeScale, startTime + 0.003);
      env.gain.exponentialRampToValueAtTime(0.0001, startTime + 0.022);
      src.connect(hp);
      hp.connect(env);
      env.connect(dest);
      src.start(startTime);
      src.stop(startTime + 0.035);
    }

    // Warm soft sub-thump (118Hz -> 48Hz)
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(118, startTime);
    osc.frequency.exponentialRampToValueAtTime(48, startTime + 0.11);
    g.gain.setValueAtTime(0.0001, startTime);
    g.gain.linearRampToValueAtTime(0.22 * volumeScale, startTime + 0.005);
    g.gain.exponentialRampToValueAtTime(0.0001, startTime + 0.125);
    osc.connect(g);
    g.connect(dest);
    osc.start(startTime);
    osc.stop(startTime + 0.15);
  }

  function createSession() {
    if (activeSession) {
      activeSession.stop();
    }

    const audioCtx = ensureContext();
    let sessionGain = null;
    let stopped = false;

    if (audioCtx && masterBus) {
      sessionGain = audioCtx.createGain();
      sessionGain.gain.setValueAtTime(1, audioCtx.currentTime);
      sessionGain.connect(masterBus);
    }

    function ready() {
      if (stopped || muted) return false;
      const c = ensureContext();
      if (!c) return false;
      if (c.state === 'suspended') {
        try { c.resume().catch(() => {}); } catch {}
      }
      if (!sessionGain && masterBus) {
        sessionGain = c.createGain();
        sessionGain.gain.setValueAtTime(1, c.currentTime);
        sessionGain.connect(masterBus);
      }
      return Boolean(sessionGain);
    }

    function playSummon(quickReveal, rarity) {
      if (!ready()) return;
      const now = ctx.currentTime;
      const isLocked = rarity === 'locked';
      const volScale = isLocked ? 0.55 : (quickReveal ? 0.78 : 1.0);

      // Airy rising/settling swoosh
      playWhoosh(
        sessionGain,
        now,
        quickReveal ? 0.34 : 0.48,
        280,
        2100,
        620,
        1.6,
        0.16 * volScale
      );

      if (isLocked) {
        playChimeNote(sessionGain, 659.25, now + 0.02, 0.35, 0.055, -0.15, 0.5);
        return;
      }

      const notes = quickReveal ? [783.99, 1174.66] : [783.99, 987.77, 1174.66]; // G5, B5, D6
      const step = 0.048;
      notes.forEach((f, idx) => {
        const pan = (idx - (notes.length - 1) / 2) * 0.28;
        playChimeNote(sessionGain, f, now + idx * step, 0.55, 0.08 * volScale, pan, 0.85);
      });
    }

    function playAnticipation(rarity) {
      if (!ready()) return;
      const now = ctx.currentTime;
      const isLocked = rarity === 'locked';
      const scale = isLocked ? 0.45 : 1.0;

      // Soft air breath swell into Beat 3
      playWhoosh(sessionGain, now, 0.26, 480, 1400, 2400, 2.2, 0.065 * scale);

      // Quiet rising harmonic pair
      [587.33, 880.0].forEach((f, i) => {
        const osc = ctx.createOscillator();
        const g = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(f, now);
        osc.frequency.exponentialRampToValueAtTime(f * 1.06, now + 0.26);
        g.gain.setValueAtTime(0.0001, now);
        g.gain.linearRampToValueAtTime((i === 0 ? 0.032 : 0.022) * scale, now + 0.19);
        g.gain.exponentialRampToValueAtTime(0.0001, now + 0.28);
        osc.connect(g);
        g.connect(sessionGain);
        osc.start(now);
        osc.stop(now + 0.30);
      });
    }

    function playReveal(award, isUnlockMode) {
      if (!ready()) return;
      const now = ctx.currentTime;
      const isLocked = !award || !award.earned || award.rarity === 'locked';
      const chord = isLocked
        ? REVEAL_CHORDS.locked
        : (REVEAL_CHORDS[award.id] || REVEAL_CHORDS[award.rarity] || REVEAL_CHORDS.ten);

      const volScale = isLocked ? 0.55 : (isUnlockMode ? 1.1 : 1.0);

      // Tactile snap + warm sub-thump
      playCardSnap(sessionGain, now, volScale);

      // Shimmer air bloom
      playWhoosh(sessionGain, now, 0.42, 900, 2800, 1100, 1.3, 0.09 * volScale);

      // Lush staggered chord arpeggio
      const stagger = isLocked ? 0.034 : 0.026;
      const noteDur = isLocked ? 0.85 : 1.65;
      const brightness = isLocked ? 0.55 : 1.0;

      chord.forEach((freq, i) => {
        const pan = chord.length > 1
          ? ((i / (chord.length - 1)) * 2 - 1) * 0.48
          : 0;
        const noteVol = (0.115 - i * 0.008) * volScale;
        playChimeNote(sessionGain, freq, now + 0.01 + i * stagger, noteDur, noteVol, pan, brightness);
      });

      // Starlight sparkle pings matching flying 4-point sparkles
      const sparkleCount = isLocked ? 2 : (isUnlockMode ? 6 : 4);
      const sparkleFreqs = [2217.46, 2637.02, 2959.96, 3322.44, 3520.00, 3951.07];
      for (let i = 0; i < sparkleCount; i++) {
        const delay = 0.18 + i * (0.72 / sparkleCount) + Math.random() * 0.06;
        const f = sparkleFreqs[(i * 2 + Math.floor(Math.random() * 2)) % sparkleFreqs.length];
        const pan = (i % 2 === 0 ? -1 : 1) * (0.25 + Math.random() * 0.45);
        playChimeNote(
          sessionGain,
          f,
          now + delay,
          0.48,
          (isLocked ? 0.018 : 0.034) * volScale,
          pan,
          0.8
        );
      }
    }

    function stop() {
      if (stopped) return;
      stopped = true;
      if (ctx && sessionGain) {
        const now = ctx.currentTime;
        try {
          sessionGain.gain.cancelScheduledValues(now);
          sessionGain.gain.setValueAtTime(sessionGain.gain.value, now);
          sessionGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.095);
          setTimeout(() => {
            try { sessionGain.disconnect(); } catch {}
          }, 120);
        } catch {}
      }
      if (activeSession === sessionObj) {
        activeSession = null;
      }
    }

    const sessionObj = { playSummon, playAnticipation, playReveal, stop };
    activeSession = sessionObj;
    return sessionObj;
  }

  function playToggleConfirm() {
    if (muted) return;
    const audioCtx = ensureContext();
    if (!audioCtx || !masterBus) return;
    if (audioCtx.state === 'suspended') {
      try { audioCtx.resume().catch(() => {}); } catch {}
    }
    const now = audioCtx.currentTime;
    playChimeNote(masterBus, 1046.5, now, 0.28, 0.07, 0, 0.9);
  }

  window.AwardCardSFX = {
    isMuted,
    setMuted,
    toggleMuted,
    unlock,
    createSession,
    playToggleConfirm
  };
})();
