(function () {
  'use strict';

  const CARD_THEMES = {
    keyboard: {
      beam: [255, 146, 48],
      glow: [255, 102, 26],
      sparkle: [255, 232, 168],
      accent: '#ffb347',
      flash: '#fff3c4',
      rim: '#ffd066',
      frameBg: 'linear-gradient(148deg, #FC8507 2.67%, #FFE4B5 51.34%, #F43F5E 98.17%)',
      miniRibbonBg: 'linear-gradient(90deg, #FC8507 0.86%, #FDBA74 60%)',
      holdersColor: 'rgba(255, 196, 128, 0.82)',
      chipBg: 'rgba(252, 133, 7, 0.22)',
      svgFilter: 'hue-rotate(105deg) saturate(1.3) brightness(1.02)',
      intensity: 1.0
    },
    ten: {
      beam: [248, 198, 72],
      glow: [224, 155, 24],
      sparkle: [255, 244, 196],
      accent: '#ffd86b',
      flash: '#fff9dc',
      rim: '#ffe484',
      frameBg: 'linear-gradient(148deg, #F59E0B 2.67%, #FFF3C4 51.34%, #FC8507 98.17%)',
      miniRibbonBg: 'linear-gradient(90deg, #F59E0B 0.86%, #FDE68A 60%)',
      holdersColor: 'rgba(255, 224, 130, 0.82)',
      chipBg: 'rgba(248, 198, 72, 0.22)',
      svgFilter: 'hue-rotate(128deg) saturate(1.25) brightness(1.06)',
      intensity: 1.0
    },
    twilight: {
      beam: [148, 108, 255],
      glow: [109, 58, 232],
      sparkle: [230, 218, 255],
      accent: '#c4b5fd',
      flash: '#f3ecff',
      rim: '#ddd6fe',
      frameBg: 'linear-gradient(148deg, #9C72FF 2.67%, #D9E1FF 51.34%, #449AFF 98.17%)',
      miniRibbonBg: 'linear-gradient(90deg, #9C72FF 0.86%, #BEA3FF 55.2%)',
      holdersColor: 'rgba(195, 169, 255, 0.69)',
      chipBg: 'rgba(156, 114, 255, 0.20)',
      svgFilter: 'none',
      intensity: 0.92
    },
    helper: {
      beam: [45, 212, 191],
      glow: [16, 163, 148],
      sparkle: [204, 251, 241],
      accent: '#5eead4',
      flash: '#e6fffb',
      rim: '#99f6e4',
      frameBg: 'linear-gradient(148deg, #2DD4BF 2.67%, #D8FFF9 51.34%, #449AFF 98.17%)',
      miniRibbonBg: 'linear-gradient(90deg, #2DD4BF 0.86%, #99F6E4 60%)',
      holdersColor: 'rgba(153, 246, 228, 0.80)',
      chipBg: 'rgba(45, 212, 191, 0.20)',
      svgFilter: 'hue-rotate(-86deg) saturate(1.05) brightness(1.03)',
      intensity: 0.88
    },
    no_reboot: {
      beam: [52, 211, 153],
      glow: [16, 185, 129],
      sparkle: [209, 250, 229],
      accent: '#34d399',
      flash: '#d1fae5',
      rim: '#6ee7b7',
      frameBg: 'linear-gradient(148deg, #3DBE8C 2.67%, #D1FAE5 51.34%, #2DD4BF 98.17%)',
      miniRibbonBg: 'linear-gradient(90deg, #3DBE8C 0.86%, #A7F3D0 60%)',
      holdersColor: 'rgba(167, 243, 208, 0.80)',
      chipBg: 'rgba(61, 190, 140, 0.20)',
      svgFilter: 'hue-rotate(-112deg) saturate(1.05) brightness(1.02)',
      intensity: 0.94
    },
    jack_of_all: {
      beam: [251, 191, 36],
      glow: [245, 158, 11],
      sparkle: [254, 249, 195],
      accent: '#fde047',
      flash: '#fef9c3',
      rim: '#a7f3d0',
      frameBg: 'linear-gradient(148deg, #F59E0B 2.67%, #FFF3C4 51.34%, #FC8507 98.17%)',
      miniRibbonBg: 'linear-gradient(90deg, #F59E0B 0.86%, #FDE68A 60%)',
      holdersColor: 'rgba(255, 224, 130, 0.82)',
      chipBg: 'rgba(248, 198, 72, 0.22)',
      svgFilter: 'hue-rotate(128deg) saturate(1.25) brightness(1.06)',
      intensity: 1.0
    },
    legendary: {
      beam: [248, 198, 72],
      glow: [224, 155, 24],
      sparkle: [255, 244, 196],
      accent: '#ffd86b',
      flash: '#fff9dc',
      rim: '#ffe484',
      frameBg: 'linear-gradient(148deg, #F59E0B 2.67%, #FFF3C4 51.34%, #FC8507 98.17%)',
      miniRibbonBg: 'linear-gradient(90deg, #F59E0B 0.86%, #FDE68A 60%)',
      holdersColor: 'rgba(255, 224, 130, 0.82)',
      chipBg: 'rgba(248, 198, 72, 0.22)',
      svgFilter: 'hue-rotate(128deg) saturate(1.25) brightness(1.06)',
      intensity: 1.0
    },
    epic: {
      beam: [148, 108, 255],
      glow: [109, 58, 232],
      sparkle: [230, 218, 255],
      accent: '#c4b5fd',
      flash: '#f3ecff',
      rim: '#ddd6fe',
      frameBg: 'linear-gradient(148deg, #9C72FF 2.67%, #D9E1FF 51.34%, #449AFF 98.17%)',
      miniRibbonBg: 'linear-gradient(90deg, #9C72FF 0.86%, #BEA3FF 55.2%)',
      holdersColor: 'rgba(195, 169, 255, 0.69)',
      chipBg: 'rgba(156, 114, 255, 0.20)',
      svgFilter: 'none',
      intensity: 0.92
    },
    rare: {
      beam: [45, 212, 191],
      glow: [16, 163, 148],
      sparkle: [204, 251, 241],
      accent: '#5eead4',
      flash: '#e6fffb',
      rim: '#99f6e4',
      frameBg: 'linear-gradient(148deg, #2DD4BF 2.67%, #D8FFF9 51.34%, #449AFF 98.17%)',
      miniRibbonBg: 'linear-gradient(90deg, #2DD4BF 0.86%, #99F6E4 60%)',
      holdersColor: 'rgba(153, 246, 228, 0.80)',
      chipBg: 'rgba(45, 212, 191, 0.20)',
      svgFilter: 'hue-rotate(-86deg) saturate(1.05) brightness(1.03)',
      intensity: 0.88
    },
    common: {
      beam: [186, 204, 226],
      glow: [120, 144, 174],
      sparkle: [232, 240, 250],
      accent: '#b8c7dc',
      flash: '#f1f5f9',
      rim: '#dbe4f0',
      frameBg: 'linear-gradient(148deg, #8A9BB5 2.67%, #EEF3FA 51.34%, #647EA8 98.17%)',
      miniRibbonBg: 'linear-gradient(90deg, #94A3B8 0.86%, #DCE4EE 60%)',
      holdersColor: 'rgba(203, 213, 225, 0.78)',
      chipBg: 'rgba(148, 163, 184, 0.22)',
      svgFilter: 'saturate(0.18) brightness(1.05)',
      intensity: 0.72
    },
    locked: {
      beam: [156, 162, 172],
      glow: [108, 114, 124],
      sparkle: [184, 189, 198],
      accent: '#9ca3af',
      flash: '#d1d5db',
      rim: '#9ca3af',
      frameBg: 'linear-gradient(148deg, #8b919c 2.67%, #b8bec8 51.34%, #767d89 98.17%)',
      miniRibbonBg: 'linear-gradient(90deg, #b8bec8 0%, #c8cdd6 100%)',
      holdersColor: 'rgba(156, 163, 175, 0.68)',
      chipBg: 'rgba(156, 163, 175, 0.14)',
      svgFilter: 'grayscale(1) brightness(0.88) contrast(0.88)',
      intensity: 0.22
    }
  };

  function getTheme(award) {
    if (!award || !award.earned || award.rarity === 'locked') {
      return CARD_THEMES.locked;
    }
    return CARD_THEMES[award.id] || CARD_THEMES[award.rarity] || CARD_THEMES.ten;
  }

  function clamp(val, min, max) {
    return val < min ? min : val > max ? max : val;
  }

  function rgba(rgb, a) {
    return `rgba(${rgb[0]},${rgb[1]},${rgb[2]},${clamp(a, 0, 1).toFixed(4)})`;
  }

  function easeOutCubic(t) {
    const inv = 1 - clamp(t, 0, 1);
    return 1 - inv * inv * inv;
  }

  function drawFourPointStar(ctx, x, y, outerR, innerR, rot, alpha, colorRgb) {
    if (alpha <= 0.005 || outerR <= 0.3) return;
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(rot);

    const haloR = outerR * 2.1;
    const halo = ctx.createRadialGradient(0, 0, 0, 0, 0, haloR);
    halo.addColorStop(0, rgba(colorRgb, alpha * 0.65));
    halo.addColorStop(0.45, rgba(colorRgb, alpha * 0.18));
    halo.addColorStop(1, rgba(colorRgb, 0));
    ctx.fillStyle = halo;
    ctx.beginPath();
    ctx.arc(0, 0, haloR, 0, Math.PI * 2);
    ctx.fill();

    // Concave 4-point needle star
    const c = innerR * 0.25;
    ctx.beginPath();
    ctx.moveTo(0, -outerR);
    ctx.quadraticCurveTo(c, -c, outerR, 0);
    ctx.quadraticCurveTo(c, c, 0, outerR);
    ctx.quadraticCurveTo(-c, c, -outerR, 0);
    ctx.quadraticCurveTo(-c, -c, 0, -outerR);
    ctx.closePath();

    ctx.fillStyle = `rgba(255,255,255,${clamp(alpha * 0.96, 0, 1).toFixed(4)})`;
    ctx.fill();

    // Bright pinpoint core
    const coreR = Math.max(0.8, outerR * 0.22);
    ctx.beginPath();
    ctx.arc(0, 0, coreR, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(255,255,255,${clamp(alpha, 0, 1).toFixed(4)})`;
    ctx.fill();

    ctx.restore();
  }

  function mount(opts) {
    const {
      backdrop,
      stage,
      rig,
      card,
      washEl,
      award,
      isUnlockMode = false,
      quickReveal = false,
      onSwipeNext,
      onSwipePrev
    } = opts;

    const theme = getTheme(award);
    const holoScale = (!award?.earned || award?.rarity === 'locked')
      ? 0
      : award.rarity === 'legendary'
        ? 1.08
        : award.rarity === 'epic'
          ? 0.98
          : award.rarity === 'rare'
            ? 0.85
            : 0.66;
    const gsap = window.gsap;
    const reducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (window.AwardCardSFX) {
      window.AwardCardSFX.unlock();
    }
    const sfx = window.AwardCardSFX ? window.AwardCardSFX.createSession() : null;

    let destroyed = false;

    // Create dual high-DPI canvases inside backdrop
    const bgCanvas = document.createElement('canvas');
    bgCanvas.className = 'award-fx-canvas is-bg';
    bgCanvas.setAttribute('aria-hidden', 'true');

    const fgCanvas = document.createElement('canvas');
    fgCanvas.className = 'award-fx-canvas is-fg';
    fgCanvas.setAttribute('aria-hidden', 'true');

    const modalEl = backdrop.querySelector('.modal');
    if (modalEl) {
      backdrop.insertBefore(bgCanvas, modalEl);
    } else {
      backdrop.appendChild(bgCanvas);
    }
    backdrop.appendChild(fgCanvas);

    const bgCtx = bgCanvas.getContext('2d');
    const fgCtx = fgCanvas.getContext('2d');

    let vw = window.innerWidth || 1280;
    let vh = window.innerHeight || 720;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const cardRectState = {
      cx: vw * 0.5,
      cy: vh * 0.5,
      hw: 175,
      hh: 235
    };

    function updateCardMetrics() {
      if (!stage) return;
      const rect = stage.getBoundingClientRect();
      if (rect.width > 10 && rect.height > 10) {
        cardRectState.cx = rect.left + rect.width * 0.5;
        cardRectState.cy = rect.top + rect.height * 0.5;
        cardRectState.hw = rect.width * 0.5;
        cardRectState.hh = rect.height * 0.5;
      }
    }

    function resizeCanvases() {
      vw = window.innerWidth || document.documentElement.clientWidth || 1280;
      vh = window.innerHeight || document.documentElement.clientHeight || 720;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      [bgCanvas, fgCanvas].forEach(c => {
        c.width = Math.round(vw * dpr);
        c.height = Math.round(vh * dpr);
      });
      updateCardMetrics();
    }

    resizeCanvases();

    // Ambient distant stardust on bgCanvas
    const stardust = Array.from({ length: 48 }, () => ({
      x: Math.random() * vw,
      y: Math.random() * vh,
      vx: (Math.random() - 0.35) * 8,
      vy: -(4 + Math.random() * 10),
      r: 0.8 + Math.random() * 1.6,
      phase: Math.random() * Math.PI * 2,
      twinkleSpeed: 1.1 + Math.random() * 2.2,
      swayFreq: 0.4 + Math.random() * 0.9,
      isGlint: Math.random() < 0.25,
      baseAlpha: 0.16 + Math.random() * 0.36
    }));

    // VFX pools
    const shockwaves = [];
    const tickBursts = [];
    const orbs = [];
    const flashBlooms = [];
    const burstParticles = [];
    const edgeStars = [];

    const maxEdgeStars = !award?.earned || award?.rarity === 'locked' ? 0 : 17;

    function spawnEdgeStar(initialPhase = false) {
      const { cx, cy, hw, hh } = cardRectState;
      // Pick one of 4 perimeter sides so stars stay clear of center text
      const side = Math.floor(Math.random() * 4);
      let x, y, vx, vy;
      const pad = 26;
      if (side === 0) {
        // Top edge
        x = cx + (Math.random() * 2 - 1) * (hw + 22);
        y = cy - hh + (Math.random() * 2 - 1) * pad;
        vx = (Math.random() - 0.5) * 8;
        vy = -(7 + Math.random() * 12);
      } else if (side === 1) {
        // Bottom edge
        x = cx + (Math.random() * 2 - 1) * (hw + 22);
        y = cy + hh + (Math.random() * 2 - 1) * pad;
        vx = (Math.random() - 0.5) * 8;
        vy = -(5 + Math.random() * 10);
      } else if (side === 2) {
        // Left edge
        x = cx - hw + (Math.random() * 2 - 1) * pad;
        y = cy + (Math.random() * 2 - 1) * (hh + 18);
        vx = -(3 + Math.random() * 8);
        vy = -(6 + Math.random() * 11);
      } else {
        // Right edge
        x = cx + hw + (Math.random() * 2 - 1) * pad;
        y = cy + (Math.random() * 2 - 1) * (hh + 18);
        vx = 3 + Math.random() * 8;
        vy = -(6 + Math.random() * 11);
      }

      const life = 1.6 + Math.random() * 1.6;
      return {
        x,
        y,
        vx,
        vy,
        size: 4.5 + Math.random() * 7.5,
        rot: Math.random() * Math.PI,
        vRot: (Math.random() - 0.5) * 0.85,
        life,
        age: initialPhase ? Math.random() * life * 0.7 : 0,
        swayAmp: 3 + Math.random() * 6,
        swayFreq: 1.5 + Math.random() * 2.0,
        phase: Math.random() * Math.PI * 2,
        isDot: Math.random() < 0.28,
        peakAlpha: 0.58 + Math.random() * 0.42
      };
    }

    function triggerSummonBurst() {
      updateCardMetrics();
      const { cx, cy } = cardRectState;

      shockwaves.push({
        x: cx,
        y: cy,
        r0: 18,
        r1: 170,
        lw0: 2.6,
        lw1: 0.5,
        alpha0: 0.95,
        age: 0,
        life: 0.55,
        color: [255, 255, 255],
        glow: false
      });

      const ticks = [];
      for (let i = 0; i < 12; i++) {
        const baseAngle = (i / 12) * Math.PI * 2 - Math.PI / 2;
        ticks.push({
          angle: baseAngle + (Math.random() - 0.5) * 0.08,
          len0: 14 + Math.random() * 4,
          len1: 24 + Math.random() * 6,
          r0: 34,
          r1: 188 + Math.random() * 14
        });
      }
      tickBursts.push({
        x: cx,
        y: cy,
        ticks,
        rotSpeed: 0.26,
        age: 0,
        life: 0.58
      });

      // Subtle hollow orb near ~12:30 (frame 00:00 signature detail)
      const orbAng = -Math.PI / 2 + 0.26;
      orbs.push({
        x: cx + Math.cos(orbAng) * 58,
        y: cy + Math.sin(orbAng) * 58,
        vx: Math.cos(orbAng) * 62,
        vy: Math.sin(orbAng) * 62,
        r: 4.5,
        age: 0,
        life: 0.65
      });
    }

    let auraBoost = 0;

    function triggerRevealBurst(unlockMode) {
      updateCardMetrics();
      const { cx, cy, hw, hh } = cardRectState;
      auraBoost = 1.0;

      flashBlooms.push({
        x: cx,
        y: cy,
        r0: 60,
        r1: Math.max(hw, hh) * 1.95,
        age: 0,
        life: 0.78
      });

      shockwaves.push({
        x: cx,
        y: cy,
        r0: 42,
        r1: 255,
        lw0: 2.8,
        lw1: 0.6,
        alpha0: 0.9,
        age: 0,
        life: 0.72,
        color: theme.sparkle,
        glow: true
      });

      const count = unlockMode ? 84 : (award?.earned ? 54 : 28);
      for (let i = 0; i < count; i++) {
        const angle = (i / count) * Math.PI * 2 + (Math.random() - 0.5) * 0.45;
        const spawnR = 15 + Math.random() * (hw * 0.9);
        const speed = 130 + Math.random() * 290;
        const isStar = Math.random() < 0.45;
        burstParticles.push({
          x: cx + Math.cos(angle) * spawnR * 0.65,
          y: cy + Math.sin(angle) * spawnR * 0.9,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed - 18,
          size: isStar ? (6 + Math.random() * 12) : (1.5 + Math.random() * 3.0),
          isStar,
          rot: Math.random() * Math.PI,
          vRot: (Math.random() - 0.5) * 3.5,
          age: 0,
          life: 0.7 + Math.random() * 0.9,
          twinklePhase: Math.random() * Math.PI * 2,
          twinkleFreq: 6 + Math.random() * 8
        });
      }
    }

    // Motion state
    const intro = {
      scale: quickReveal ? 0.42 : 0.16,
      opacity: 0,
      rotY: quickReveal ? 225 : 248,
      rotX: 16,
      rotZ: -18,
      y: 28,
      z: -160
    };

    const motion = {
      idleWeight: 0,
      pointerWeight: 0,
      pointerTargetWeight: 0,
      pointerTargetX: 0,
      pointerTargetY: 0,
      pointerTargetZ: 0,
      pointerRotX: 0,
      pointerRotY: 0,
      pointerRotZ: 0,
      dragStartX: null,
      dragDeltaX: 0,
      dragX: 0,
      isDragging: false,
      elapsed: 0,
      swayT: 0,
      finalRotX: 0,
      finalRotY: 0
    };

    let timeline = null;
    let washTween = null;

    if (reducedMotion || !gsap) {
      intro.scale = 1;
      intro.opacity = 1;
      intro.rotY = 0;
      intro.rotX = 0;
      intro.rotZ = 0;
      intro.y = 0;
      intro.z = 0;
      motion.idleWeight = reducedMotion ? 0 : 1;
      if (stage) {
        stage.style.opacity = '1';
      }
      if (rig) {
        rig.style.opacity = '1';
        rig.style.transform = 'none';
      }
      if (reducedMotion) {
        // Still allow subtle static lighting on card
        card?.style.setProperty('--sx', '32%');
        card?.style.setProperty('--sy', '28%');
        card?.style.setProperty('--s-ang', '118deg');
        card?.style.setProperty('--s-op', '0.28');
        card?.style.setProperty('--rim-x', '34%');
        renderStaticBackdrop();
      }
      sfx?.playReveal(award, isUnlockMode);
    } else {
      if (stage) {
        gsap.set(stage, { opacity: 0 });
      }
      gsap.set(rig, {
        transformOrigin: '50% 50%',
        x: 0,
        y: intro.y,
        z: intro.z,
        rotationX: intro.rotX,
        rotationY: intro.rotY,
        rotationZ: intro.rotZ,
        scale: intro.scale,
        opacity: 1,
        force3D: true
      });

      timeline = gsap.timeline();

      const tBeat1 = quickReveal ? 0.40 : 0.58;
      const tBeat2 = quickReveal ? 0.22 : 0.36;

      // Beat 1: Summon spin onto BACK face
      timeline.call(() => {
        if (!destroyed) {
          triggerSummonBurst();
          sfx?.playSummon(quickReveal, award?.rarity);
        }
      }, null, 0.04);

      timeline.to(intro, {
        scale: 1,
        opacity: 1,
        rotY: 180,
        rotX: 4,
        rotZ: 5.5,
        y: -4,
        z: 0,
        duration: tBeat1,
        ease: 'power3.out'
      }, 0);

      // Beat 2: Anticipation back-face float / wind-up
      timeline.call(() => {
        if (!destroyed) sfx?.playAnticipation(award?.rarity);
      }, null, tBeat1);

      timeline.to(intro, {
        rotY: 194,
        rotZ: 7.2,
        rotX: 5,
        y: -10,
        scale: 0.97,
        duration: tBeat2,
        ease: 'sine.inOut'
      });

      // Beat 3: Elastic Reveal Flip to FRONT face
      const beat3Start = timeline.duration();

      timeline.to(intro, {
        rotY: 0,
        duration: 0.66,
        ease: 'back.out(1.45)'
      }, beat3Start);

      timeline.to(intro, {
        rotZ: 0,
        rotX: 0,
        y: 0,
        duration: 0.64,
        ease: 'power3.out'
      }, beat3Start);

      timeline.to(intro, {
        scale: 1.055,
        duration: 0.18,
        ease: 'power2.out'
      }, beat3Start);

      timeline.to(intro, {
        scale: 1.0,
        duration: 0.48,
        ease: 'elastic.out(1, 0.65)'
      }, beat3Start + 0.18);

      // Reveal Climax at ~0.12s into Beat 3 (when card crosses 90deg)
      timeline.call(() => {
        if (destroyed) return;
        triggerRevealBurst(isUnlockMode);
        sfx?.playReveal(award, isUnlockMode);
        if (washEl) {
          washTween = gsap.fromTo(washEl, { opacity: 0 }, {
            keyframes: [
              { opacity: 0.95, duration: 0.10, ease: 'power2.out' },
              { opacity: 0, duration: 0.72, ease: 'power2.out' }
            ]
          });
        }
      }, null, beat3Start + 0.12);

      // Beat 4: Seamless hand-off to continuous organic sway
      const beat4Start = Math.max(0, timeline.duration() - 0.22);
      timeline.to(motion, {
        idleWeight: 1,
        duration: 0.65,
        ease: 'sine.inOut'
      }, beat4Start);
    }

    function renderStaticBackdrop() {
      bgCtx.save();
      bgCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
      bgCtx.clearRect(0, 0, vw, vh);

      const lx = vw * 0.14;
      const ly = vh * 0.24;
      const beamR = Math.max(vw, vh) * 0.72;
      const beamGrad = bgCtx.createRadialGradient(lx, ly, 0, lx, ly, beamR);
      beamGrad.addColorStop(0, rgba(theme.beam, 0.28 * theme.intensity));
      beamGrad.addColorStop(0.45, rgba(theme.beam, 0.11 * theme.intensity));
      beamGrad.addColorStop(1, rgba(theme.beam, 0));
      bgCtx.fillStyle = beamGrad;
      bgCtx.fillRect(0, 0, vw, vh);

      const { cx, cy, hh } = cardRectState;
      const auraR = hh * 1.45;
      const auraGrad = bgCtx.createRadialGradient(cx, cy, 0, cx, cy, auraR);
      auraGrad.addColorStop(0, rgba(theme.glow, 0.28 * theme.intensity));
      auraGrad.addColorStop(0.55, rgba(theme.beam, 0.10 * theme.intensity));
      auraGrad.addColorStop(1, rgba(theme.glow, 0));
      bgCtx.fillStyle = auraGrad;
      bgCtx.fillRect(0, 0, vw, vh);
      bgCtx.restore();
    }

    function renderCanvases(dt) {
      updateCardMetrics();
      const { cx, cy, hh } = cardRectState;
      const t = motion.elapsed;

      auraBoost = Math.max(0, auraBoost - dt * 1.1);

      // ==================== BG CANVAS ====================
      bgCtx.save();
      bgCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
      bgCtx.clearRect(0, 0, vw, vh);

      // 1. Volumetric top-left directional light wash
      const lx = vw * 0.14 + Math.sin(t * 0.35) * 18;
      const ly = vh * 0.24 + Math.cos(t * 0.28) * 14;
      const beamAlpha = (0.26 + Math.sin(t * 0.7) * 0.045) * theme.intensity;
      const beamR = Math.max(vw, vh) * 0.76;

      bgCtx.save();
      bgCtx.translate(lx, ly);
      bgCtx.rotate(0.28);
      bgCtx.scale(1.18, 0.88);
      const beamGrad = bgCtx.createRadialGradient(0, 0, 0, 0, 0, beamR);
      beamGrad.addColorStop(0, rgba(theme.beam, beamAlpha));
      beamGrad.addColorStop(0.42, rgba(theme.beam, beamAlpha * 0.42));
      beamGrad.addColorStop(0.78, rgba(theme.glow, beamAlpha * 0.10));
      beamGrad.addColorStop(1, rgba(theme.beam, 0));
      bgCtx.fillStyle = beamGrad;
      bgCtx.beginPath();
      bgCtx.arc(0, 0, beamR, 0, Math.PI * 2);
      bgCtx.fill();
      bgCtx.restore();

      // 2. Card Aura Halo (parallax opposite to card rotation)
      const ax = cx - motion.finalRotY * 2.2;
      const ay = cy + motion.finalRotX * 1.8;
      const auraScale = 1 + auraBoost * 0.38 + Math.sin(t * 1.3) * 0.04;
      const auraR = hh * 1.48 * auraScale;
      const auraAlpha = (0.24 + auraBoost * 0.32 + Math.sin(t * 1.3) * 0.03) * theme.intensity;
      const auraGrad = bgCtx.createRadialGradient(ax, ay, 0, ax, ay, auraR);
      auraGrad.addColorStop(0, rgba(theme.glow, auraAlpha));
      auraGrad.addColorStop(0.48, rgba(theme.beam, auraAlpha * 0.4));
      auraGrad.addColorStop(1, rgba(theme.glow, 0));
      bgCtx.fillStyle = auraGrad;
      bgCtx.beginPath();
      bgCtx.arc(ax, ay, auraR, 0, Math.PI * 2);
      bgCtx.fill();

      // 3. Distant Ambient Stardust (~48 particles)
      for (let i = 0; i < stardust.length; i++) {
        const s = stardust[i];
        s.x += (s.vx + Math.sin(t * s.swayFreq + s.phase) * 5) * dt;
        s.y += s.vy * dt;
        if (s.y < -12) { s.y = vh + 12; s.x = Math.random() * vw; }
        if (s.x < -12) s.x = vw + 12;
        if (s.x > vw + 12) s.x = -12;

        const tw = 0.45 + 0.55 * Math.sin(t * s.twinkleSpeed + s.phase);
        const alpha = s.baseAlpha * tw;
        if (s.isGlint) {
          drawFourPointStar(bgCtx, s.x, s.y, s.r * 2.4, s.r * 0.7, t * 0.3 + s.phase, alpha * 0.9, theme.sparkle);
        } else {
          bgCtx.beginPath();
          bgCtx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
          bgCtx.fillStyle = rgba(theme.sparkle, alpha);
          bgCtx.fill();
        }
      }

      bgCtx.restore();

      // ==================== FG CANVAS ====================
      fgCtx.save();
      fgCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
      fgCtx.clearRect(0, 0, vw, vh);
      fgCtx.globalCompositeOperation = 'lighter';

      // 1. Shockwaves (summon & reveal rings)
      for (let i = shockwaves.length - 1; i >= 0; i--) {
        const sw = shockwaves[i];
        sw.age += dt;
        const p = sw.age / sw.life;
        if (p >= 1) {
          shockwaves.splice(i, 1);
          continue;
        }
        const e = easeOutCubic(p);
        const rad = sw.r0 + (sw.r1 - sw.r0) * e;
        const lw = sw.lw0 + (sw.lw1 - sw.lw0) * e;
        const alpha = sw.alpha0 * (1 - p) * (1 - p * 0.35);

        fgCtx.save();
        fgCtx.beginPath();
        fgCtx.arc(sw.x, sw.y, rad, 0, Math.PI * 2);
        fgCtx.lineWidth = lw;
        fgCtx.strokeStyle = rgba(sw.color, alpha);
        if (sw.glow) {
          fgCtx.shadowColor = rgba(theme.beam, alpha * 0.9);
          fgCtx.shadowBlur = 22;
        }
        fgCtx.stroke();
        fgCtx.restore();
      }

      // 2. 12 radial tapered white speed-ticks (summon burst)
      for (let i = tickBursts.length - 1; i >= 0; i--) {
        const tb = tickBursts[i];
        tb.age += dt;
        const p = tb.age / tb.life;
        if (p >= 1) {
          tickBursts.splice(i, 1);
          continue;
        }
        const e = easeOutCubic(p);
        const alpha = (1 - p) * 0.95;
        const rotOffset = tb.age * tb.rotSpeed;

        fgCtx.save();
        fgCtx.translate(tb.x, tb.y);
        for (let j = 0; j < tb.ticks.length; j++) {
          const tk = tb.ticks[j];
          const ang = tk.angle + rotOffset;
          const dist = tk.r0 + (tk.r1 - tk.r0) * e;
          const len = tk.len0 + (tk.len1 - tk.len0) * (1 - p * 0.65);
          const inner = Math.max(10, dist - len);
          const x1 = Math.cos(ang) * inner;
          const y1 = Math.sin(ang) * inner;
          const x2 = Math.cos(ang) * dist;
          const y2 = Math.sin(ang) * dist;

          const grad = fgCtx.createLinearGradient(x1, y1, x2, y2);
          grad.addColorStop(0, `rgba(255,255,255,0)`);
          grad.addColorStop(0.55, `rgba(255,255,255,${(alpha * 0.85).toFixed(3)})`);
          grad.addColorStop(1, `rgba(255,255,255,${alpha.toFixed(3)})`);

          fgCtx.beginPath();
          fgCtx.moveTo(x1, y1);
          fgCtx.lineTo(x2, y2);
          fgCtx.lineWidth = 2.1 * (1 - p * 0.45);
          fgCtx.lineCap = 'round';
          fgCtx.strokeStyle = grad;
          fgCtx.stroke();
        }
        fgCtx.restore();
      }

      // 3. Hollow orb detail near ~12:30
      for (let i = orbs.length - 1; i >= 0; i--) {
        const o = orbs[i];
        o.age += dt;
        const p = o.age / o.life;
        if (p >= 1) {
          orbs.splice(i, 1);
          continue;
        }
        o.x += o.vx * dt;
        o.y += o.vy * dt;
        o.vx *= Math.pow(0.25, dt);
        o.vy *= Math.pow(0.25, dt);
        const alpha = Math.sin(p * Math.PI) * 0.85;
        fgCtx.beginPath();
        fgCtx.arc(o.x, o.y, o.r, 0, Math.PI * 2);
        fgCtx.lineWidth = 1.4;
        fgCtx.strokeStyle = `rgba(255,255,255,${alpha.toFixed(3)})`;
        fgCtx.stroke();
      }

      // 4. Reveal volumetric bloom flash
      for (let i = flashBlooms.length - 1; i >= 0; i--) {
        const fb = flashBlooms[i];
        fb.age += dt;
        const p = fb.age / fb.life;
        if (p >= 1) {
          flashBlooms.splice(i, 1);
          continue;
        }
        const peak = 0.128; // ~0.10s of 0.78s
        const alpha = p < peak
          ? easeOutCubic(p / peak)
          : Math.pow(1 - (p - peak) / (1 - peak), 1.7);
        const rad = fb.r0 + (fb.r1 - fb.r0) * easeOutCubic(p);
        const grad = fgCtx.createRadialGradient(fb.x, fb.y, 0, fb.x, fb.y, rad);
        grad.addColorStop(0, `rgba(255,255,255,${(alpha * 0.92).toFixed(3)})`);
        grad.addColorStop(0.28, rgba(theme.sparkle, alpha * 0.65));
        grad.addColorStop(0.62, rgba(theme.glow, alpha * 0.28));
        grad.addColorStop(1, rgba(theme.glow, 0));
        fgCtx.fillStyle = grad;
        fgCtx.beginPath();
        fgCtx.arc(fb.x, fb.y, rad, 0, Math.PI * 2);
        fgCtx.fill();
      }

      // 5. Starlight Explosion burst particles
      const dragFactor = Math.pow(0.06, dt);
      for (let i = burstParticles.length - 1; i >= 0; i--) {
        const pt = burstParticles[i];
        pt.age += dt;
        const p = pt.age / pt.life;
        if (p >= 1) {
          burstParticles.splice(i, 1);
          continue;
        }
        pt.vx *= dragFactor;
        pt.vy = pt.vy * dragFactor - 14 * dt; // gentle upward buoyancy
        pt.x += pt.vx * dt;
        pt.y += pt.vy * dt;
        pt.rot += pt.vRot * dt;

        const fade = p < 0.12 ? (p / 0.12) : Math.pow(1 - (p - 0.12) / 0.88, 1.35);
        const twinkle = 0.65 + 0.35 * Math.sin(pt.age * pt.twinkleFreq + pt.twinklePhase);
        const alpha = fade * twinkle;

        if (pt.isStar) {
          const sz = pt.size * (0.7 + 0.35 * (1 - p));
          drawFourPointStar(fgCtx, pt.x, pt.y, sz, sz * 0.26, pt.rot, alpha, theme.sparkle);
        } else {
          const g = fgCtx.createRadialGradient(pt.x, pt.y, 0, pt.x, pt.y, pt.size * 2.1);
          g.addColorStop(0, `rgba(255,255,255,${alpha.toFixed(3)})`);
          g.addColorStop(0.45, rgba(theme.sparkle, alpha * 0.65));
          g.addColorStop(1, rgba(theme.beam, 0));
          fgCtx.fillStyle = g;
          fgCtx.beginPath();
          fgCtx.arc(pt.x, pt.y, pt.size * 2.1, 0, Math.PI * 2);
          fgCtx.fill();
        }
      }

      // 6. Continuous Idle Floating Stars & Edge Glints (after 1.15s)
      if (t > 1.15) {
        while (edgeStars.length < maxEdgeStars) {
          edgeStars.push(spawnEdgeStar(edgeStars.length < Math.floor(maxEdgeStars * 0.6)));
        }
        for (let i = edgeStars.length - 1; i >= 0; i--) {
          const es = edgeStars[i];
          es.age += dt;
          const p = es.age / es.life;
          if (p >= 1) {
            edgeStars[i] = spawnEdgeStar(false);
            continue;
          }
          es.x += (es.vx + Math.sin(es.age * es.swayFreq + es.phase) * es.swayAmp) * dt;
          es.y += es.vy * dt;
          es.rot += es.vRot * dt;

          const bell = Math.sin(p * Math.PI);
          const alpha = bell * es.peakAlpha;
          const scale = 0.5 + 0.5 * bell;

          if (es.isDot) {
            const r = es.size * 0.28 * scale;
            const g = fgCtx.createRadialGradient(es.x, es.y, 0, es.x, es.y, r * 3);
            g.addColorStop(0, `rgba(255,255,255,${alpha.toFixed(3)})`);
            g.addColorStop(0.5, rgba(theme.sparkle, alpha * 0.55));
            g.addColorStop(1, rgba(theme.beam, 0));
            fgCtx.fillStyle = g;
            fgCtx.beginPath();
            fgCtx.arc(es.x, es.y, r * 3, 0, Math.PI * 2);
            fgCtx.fill();
          } else {
            drawFourPointStar(
              fgCtx,
              es.x,
              es.y,
              es.size * scale,
              es.size * 0.24 * scale,
              es.rot,
              alpha,
              theme.sparkle
            );
          }
        }
      }

      fgCtx.restore();
    }

    function updateSurfaceLighting(rotX, rotY) {
      if (!card) return;
      // Front-facing normalized tilt (modulate smoothly near +/-90deg)
      const normY = ((rotY % 360) + 540) % 360 - 180;
      const frontFactor = clamp(1 - Math.abs(normY) / 90, 0, 1);
      const effY = clamp(normY, -24, 24) * frontFactor;
      const effX = clamp(rotX, -18, 18) * frontFactor;

      const sx = (50 + effY * 3.1).toFixed(1);
      const sy = (50 - effX * 3.1).toFixed(1);
      const sAng = (114 + effY * 1.9).toFixed(1);
      const sOp = (0.26 + Math.min(0.46, (Math.abs(effY) + Math.abs(effX)) * 0.024)).toFixed(3);
      const rimX = (50 + effY * 3.8).toFixed(1);
      const shadowX = (-effY * 1.4).toFixed(1);
      const shadowY = (24 + effX * 0.9).toFixed(1);

      const tiltMag = Math.hypot(effX, effY);
      const holoX = (50 + effY * 3.4).toFixed(1);
      const holoY = (50 - effX * 3.4).toFixed(1);
      const holoX2 = (50 - effY * 2.6).toFixed(1);
      const holoY2 = (50 + effX * 2.6).toFixed(1);
      const holoAng = (122 + effY * 2.8 - effX * 1.4).toFixed(1);
      const holoHue = (effY * 8.5 - effX * 4.5).toFixed(1);
      const holoOp = clamp((0.28 + tiltMag * 0.038) * holoScale * frontFactor, 0, 0.92).toFixed(3);
      const holoGlitterOp = clamp((0.2 + tiltMag * 0.032) * holoScale * frontFactor, 0, 0.85).toFixed(3);

      card.style.setProperty('--sx', `${sx}%`);
      card.style.setProperty('--sy', `${sy}%`);
      card.style.setProperty('--s-ang', `${sAng}deg`);
      card.style.setProperty('--s-op', sOp);
      card.style.setProperty('--rim-x', `${rimX}%`);
      card.style.setProperty('--shadow-x', `${shadowX}px`);
      card.style.setProperty('--shadow-y', `${shadowY}px`);
      card.style.setProperty('--holo-x', `${holoX}%`);
      card.style.setProperty('--holo-y', `${holoY}%`);
      card.style.setProperty('--holo-x2', `${holoX2}%`);
      card.style.setProperty('--holo-y2', `${holoY2}%`);
      card.style.setProperty('--holo-ang', `${holoAng}deg`);
      card.style.setProperty('--holo-hue', `${holoHue}deg`);
      card.style.setProperty('--holo-op', holoOp);
      card.style.setProperty('--holo-glitter-op', holoGlitterOp);
    }

    function onTick(time, deltaTime) {
      if (destroyed) return;
      const dt = Math.min((deltaTime || 16.67) / 1000, 0.05);
      motion.elapsed += dt;
      motion.swayT += dt;

      // Multi-harmonic organic rocking (non-integer frequency ratios)
      const st = motion.swayT;
      const swayRotY = Math.sin(st * 1.22) * 9.5 + Math.sin(st * 0.51 + 1.1) * 3.0;
      const swayRotX = Math.sin(st * 0.88 + 0.7) * 3.6 + Math.cos(st * 0.39) * 1.3;
      const swayRotZ = Math.sin(st * 1.22 - 0.55) * 2.5; // lagged follow-through roll
      const swayY = Math.sin(st * 1.48) * 6.5;

      // Smooth exponential damping for pointer hover & drag return
      const k = 1 - Math.exp(-dt * 7.5);
      motion.pointerWeight += (motion.pointerTargetWeight - motion.pointerWeight) * k;
      motion.pointerRotX += (motion.pointerTargetX - motion.pointerRotX) * k;
      motion.pointerRotY += (motion.pointerTargetY - motion.pointerRotY) * k;
      motion.pointerRotZ += (motion.pointerTargetZ - motion.pointerRotZ) * k;

      if (motion.isDragging) {
        motion.dragX += (motion.dragDeltaX - motion.dragX) * (1 - Math.exp(-dt * 18));
      } else {
        motion.dragX += (0 - motion.dragX) * (1 - Math.exp(-dt * 9));
      }

      const dragRotY = clamp(motion.dragX * 0.11, -20, 20);
      const dragRotZ = clamp(motion.dragX * 0.032, -6.5, 6.5);

      const iw = motion.idleWeight;
      const pw = motion.pointerWeight;

      const finalRotY = intro.rotY + iw * ((1 - pw * 0.82) * swayRotY + pw * motion.pointerRotY) + dragRotY;
      const finalRotX = intro.rotX + iw * ((1 - pw * 0.82) * swayRotX + pw * motion.pointerRotX);
      const finalRotZ = intro.rotZ + iw * ((1 - pw * 0.82) * swayRotZ + pw * motion.pointerRotZ) + dragRotZ;
      const finalY = intro.y + iw * swayY;
      const finalScale = intro.scale * (1 + pw * 0.015);

      motion.finalRotX = finalRotX;
      motion.finalRotY = finalRotY;

      if (gsap && stage) {
        gsap.set(stage, { opacity: intro.opacity });
      }
      if (gsap && rig) {
        gsap.set(rig, {
          x: motion.dragX * 0.45,
          y: finalY,
          z: intro.z,
          rotationX: finalRotX,
          rotationY: finalRotY,
          rotationZ: finalRotZ,
          scale: finalScale,
          force3D: true
        });
      }

      updateSurfaceLighting(finalRotX, finalRotY);
      renderCanvases(dt);
    }

    // Pointer hover tilt on backdrop
    const onPointerHoverMove = e => {
      if (!stage || motion.isDragging || reducedMotion) return;
      const rect = stage.getBoundingClientRect();
      if (rect.width < 1 || rect.height < 1) return;
      const dx = clamp((e.clientX - (rect.left + rect.width * 0.5)) / (rect.width * 0.65), -1.25, 1.25);
      const dy = clamp((e.clientY - (rect.top + rect.height * 0.5)) / (rect.height * 0.65), -1.25, 1.25);
      const maxTilt = 15;
      motion.pointerTargetWeight = 1;
      motion.pointerTargetY = clamp(dx * maxTilt, -maxTilt, maxTilt);
      motion.pointerTargetX = clamp(-dy * maxTilt * 0.85, -maxTilt, maxTilt);
      motion.pointerTargetZ = clamp(dx * 2.4, -3, 3);
    };

    const onPointerHoverLeave = () => {
      motion.pointerTargetWeight = 0;
      motion.pointerTargetX = 0;
      motion.pointerTargetY = 0;
      motion.pointerTargetZ = 0;
    };

    // Drag-to-swipe on stage
    const onStagePointerDown = e => {
      if (e.target.closest('button')) return;
      motion.dragStartX = e.clientX;
      motion.dragDeltaX = 0;
      motion.isDragging = true;
      stage.classList.add('is-dragging');
      try { stage.setPointerCapture(e.pointerId); } catch {}
    };

    const onStagePointerMove = e => {
      if (!motion.isDragging || motion.dragStartX === null) return;
      motion.dragDeltaX = e.clientX - motion.dragStartX;
    };

    const endStageSwipe = () => {
      if (!motion.isDragging) return;
      const dx = motion.dragDeltaX;
      motion.dragStartX = null;
      motion.dragDeltaX = 0;
      motion.isDragging = false;
      stage.classList.remove('is-dragging');

      if (dx <= -55 && typeof onSwipeNext === 'function') {
        onSwipeNext();
      } else if (dx >= 55 && typeof onSwipePrev === 'function') {
        onSwipePrev();
      }
    };

    window.addEventListener('resize', resizeCanvases);
    backdrop.addEventListener('mousemove', onPointerHoverMove);
    backdrop.addEventListener('mouseleave', onPointerHoverLeave);
    if (stage) {
      stage.addEventListener('pointerdown', onStagePointerDown);
      stage.addEventListener('pointermove', onStagePointerMove);
      stage.addEventListener('pointerup', endStageSwipe);
      stage.addEventListener('pointercancel', endStageSwipe);
    }

    if (gsap && !reducedMotion) {
      gsap.ticker.add(onTick);
    }

    function destroy() {
      if (destroyed) return;
      destroyed = true;

      if (sfx) {
        try { sfx.stop(); } catch {}
      }

      if (timeline) {
        try { timeline.kill(); } catch {}
        timeline = null;
      }
      if (washTween) {
        try { washTween.kill(); } catch {}
        washTween = null;
      }
      if (gsap) {
        try { gsap.ticker.remove(onTick); } catch {}
        if (stage) { try { gsap.killTweensOf(stage); } catch {} }
        if (rig) { try { gsap.killTweensOf(rig); } catch {} }
        if (washEl) { try { gsap.killTweensOf(washEl); } catch {} }
      }

      window.removeEventListener('resize', resizeCanvases);
      backdrop.removeEventListener('mousemove', onPointerHoverMove);
      backdrop.removeEventListener('mouseleave', onPointerHoverLeave);
      if (stage) {
        stage.removeEventListener('pointerdown', onStagePointerDown);
        stage.removeEventListener('pointermove', onStagePointerMove);
        stage.removeEventListener('pointerup', endStageSwipe);
        stage.removeEventListener('pointercancel', endStageSwipe);
      }

      if (bgCanvas.parentNode) bgCanvas.parentNode.removeChild(bgCanvas);
      if (fgCanvas.parentNode) fgCanvas.parentNode.removeChild(fgCanvas);
    }

    return { destroy, theme };
  }

  window.AwardCardFX = {
    CARD_THEMES,
    getTheme,
    mount
  };
})();
