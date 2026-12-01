import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { SECTION_NARRATIONS, SECTION_ORDER } from '../data/sections';

const STORAGE_KEY = 'tayaba_svg_guide_layout_v1';

export const DEFAULT_PIVOTS = {
  eyeRange: 1.0,
  eyeSpeed: 24,
  eyeOffsetY: 0,
  eyelidOffsetY: 0,
  mouthOffsetY: 0,
  rightShoulderX: 138,
  rightShoulderY: 234,
  rightElbowX: 112,
  rightElbowY: 298,
  rightWristX: 88,
  rightWristY: 344,
  leftShoulderX: 222,
  leftShoulderY: 234,
  leftElbowX: 248,
  leftElbowY: 298,
  leftWristX: 272,
  leftWristY: 344,
};

const VISEME_TARGETS = {
  neutral: { open: 0.0, width: 0.0, round: 0.0, smile: 1.0 },
  closed: { open: 0.04, width: -0.18, round: 0.0, smile: 0.25 },
  wide: { open: 0.44, width: 0.85, round: 0.0, smile: 0.65 },
  round: { open: 0.56, width: -0.68, round: 1.0, smile: 0.0 },
  open: { open: 0.96, width: 0.16, round: 0.12, smile: 0.15 },
};

function clamp(v, min, max) {
  return Math.max(min, Math.min(max, v));
}

function lerp(a, b, t) {
  return a + (b - a) * t;
}

function easeInOutCubic(t) {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

function classifyWordViseme(word = '') {
  const clean = word.toLowerCase().replace(/[^a-z]/g, '');
  if (!clean) return 'neutral';
  if (/^[mbp]/.test(clean) && clean.length <= 2) return 'closed';
  if (/[ouqw]/.test(clean) && !/[aei]/.test(clean.slice(0, 2))) return 'round';
  if (/^[ou]/.test(clean) || /(oo|ou|ow|oh)/.test(clean)) return 'round';
  if (/^[ei]/.test(clean) || /(ee|ea|ie|ey|iy)/.test(clean)) return 'wide';
  if (/[a]/.test(clean)) return 'open';
  if (/[ei]/.test(clean)) return 'wide';
  if (/[mbp]$/.test(clean)) return 'closed';
  return 'open';
}

function getDefaultLayout() {
  if (typeof window === 'undefined') {
    return { x: 880, y: 280, width: 300, minimized: false, fullBody: false };
  }
  const vw = window.innerWidth;
  const vh = window.innerHeight;
  const isMobile = vw <= 640;
  const width = isMobile ? 196 : 300;
  const maxWidthByHeight = Math.max(160, Math.floor(vh * 0.7 * 0.75));
  const safeWidth = clamp(width, 160, maxWidthByHeight);
  const height = Math.round((safeWidth * 4) / 3);
  const marginX = isMobile ? 8 : 16;
  const marginY = isMobile ? 8 : 14;
  return {
    x: Math.max(8, vw - safeWidth - marginX),
    y: Math.max(8, vh - height - marginY),
    width: safeWidth,
    minimized: false,
    fullBody: false,
  };
}

function clampLayout(raw) {
  if (typeof window === 'undefined') return raw;
  const vw = window.innerWidth;
  const vh = window.innerHeight;
  const isMobile = vw <= 640;
  const maxWidthByHeight = Math.max(160, Math.floor(vh * 0.7 * 0.75));
  const viewportCap = isMobile ? Math.min(205, vw - 16) : Math.min(440, vw - 16);
  const maxWidth = Math.min(viewportCap, maxWidthByHeight);
  const width = clamp(Math.round(raw.width || (isMobile ? 190 : 300)), 160, Math.max(160, maxWidth));
  const height = Math.round((width * 4) / 3);
  const boxW = raw.minimized ? 60 : width;
  const boxH = raw.minimized ? 60 : height;
  return {
    ...raw,
    width,
    x: clamp(Math.round(raw.x ?? vw - boxW - (isMobile ? 8 : 16)), 8, Math.max(8, vw - boxW - 8)),
    y: clamp(Math.round(raw.y ?? vh - boxH - (isMobile ? 8 : 14)), 8, Math.max(8, vh - boxH - 8)),
  };
}

function loadSavedLayout() {
  const def = getDefaultLayout();
  if (typeof window === 'undefined') return def;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return clampLayout(def);
    const parsed = JSON.parse(raw);
    if (typeof parsed !== 'object' || !parsed) return clampLayout(def);
    return clampLayout({
      ...def,
      ...parsed,
    });
  } catch {
    return clampLayout(def);
  }
}

export function useCharacterGuide({ debugMode = false } = {}) {
  const widgetRef = useRef(null);

  // SVG layer refs mutated cleanly inside 60fps requestAnimationFrame (zero React re-renders per frame)
  const svgRefs = useMemo(
    () => ({
      breathGroup: { current: null },
      head: { current: null },
      hijab: { current: null },
      hijabFront: { current: null },
      faceGroup: { current: null },
      eyebrows: { current: null },
      leftIrisGroup: { current: null },
      rightIrisGroup: { current: null },
      leftHighlightGroup: { current: null },
      rightHighlightGroup: { current: null },
      leftEyelid: { current: null },
      rightEyelid: { current: null },
      rightUpperArm: { current: null },
      rightForearm: { current: null },
      rightHand: { current: null },
      leftArm: { current: null },
      leftForearm: { current: null },
      leftHand: { current: null },
      mouthGroup: { current: null },
      mouthCavity: { current: null },
      mouthTeeth: { current: null },
      mouthTongue: { current: null },
      mouthUpperLip: { current: null },
      mouthLowerLip: { current: null },
      mouthCrease: { current: null },
    }),
    []
  );

  // Persisted layout state (position, width, minimized, fullBody)
  const [layout, setLayout] = useState(() => loadSavedLayout());
  const layoutRef = useRef(layout);
  layoutRef.current = layout;

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(layout));
    } catch {
      // Ignore storage quota errors
    }
  }, [layout]);

  useEffect(() => {
    const handleResize = () => {
      setLayout((prev) => clampLayout(prev));
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Reduced motion preference
  const [reducedMotion, setReducedMotion] = useState(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return false;
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return undefined;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onChange = (e) => setReducedMotion(e.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);
  const reducedMotionRef = useRef(reducedMotion);
  reducedMotionRef.current = reducedMotion;

  // Debug pivot offsets & viseme test state
  const [pivots, setPivots] = useState(DEFAULT_PIVOTS);
  const pivotsRef = useRef(pivots);
  pivotsRef.current = pivots;
  const [testViseme, setTestViseme] = useState('auto');
  const testVisemeRef = useRef(testViseme);
  testVisemeRef.current = testViseme;

  // Speech + Subtitle state
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [activeSpeech, setActiveSpeech] = useState(() => ({
    id: 'home',
    title: SECTION_NARRATIONS.home.title,
    text: SECTION_NARRATIONS.home.text,
  }));
  const [activeSectionId, setActiveSectionId] = useState('home');
  const [showWaveBubble, setShowWaveBubble] = useState(false);

  const soundEnabledRef = useRef(soundEnabled);
  soundEnabledRef.current = soundEnabled;
  const isSpeakingRef = useRef(isSpeaking);
  isSpeakingRef.current = isSpeaking;
  const hasInteractedRef = useRef(false);

  // Track user interaction so section auto-narration only starts after user click/gesture
  useEffect(() => {
    const markInteracted = () => {
      hasInteractedRef.current = true;
    };
    window.addEventListener('pointerdown', markInteracted, { passive: true, capture: true });
    window.addEventListener('keydown', markInteracted, { passive: true, capture: true });
    return () => {
      window.removeEventListener('pointerdown', markInteracted, { capture: true });
      window.removeEventListener('keydown', markInteracted, { capture: true });
    };
  }, []);

  // Voice synthesis helpers
  const voiceRef = useRef(null);
  const keepaliveRef = useRef(null);
  const utteranceTokenRef = useRef(0);
  const visemeStateRef = useRef({
    target: 'neutral',
    lastBoundaryMs: 0,
    pauseBetweenWordsUntilMs: 0,
    speechStartMs: 0,
    open: 0,
    width: 0,
    round: 0,
    smile: 1,
  });

  useEffect(() => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return undefined;
    const synth = window.speechSynthesis;
    const pickVoice = () => {
      const voices = synth.getVoices();
      if (!voices.length) return;
      const en = voices.filter((v) => v.lang?.toLowerCase().startsWith('en'));
      const pool = en.length ? en : voices;
      const preferred = [
        'google us english',
        'microsoft aria',
        'microsoft jenny',
        'microsoft zira',
        'samantha',
        'victoria',
        'karen',
        'natural',
        'female',
      ];
      for (const kw of preferred) {
        const hit = pool.find((v) => v.name.toLowerCase().includes(kw));
        if (hit) {
          voiceRef.current = hit;
          return;
        }
      }
      voiceRef.current = pool[0] || null;
    };
    pickVoice();
    synth.addEventListener?.('voiceschanged', pickVoice);
    return () => {
      synth.removeEventListener?.('voiceschanged', pickVoice);
      if (keepaliveRef.current) clearInterval(keepaliveRef.current);
      try {
        synth.cancel();
      } catch {
        // Ignore cleanup errors
      }
    };
  }, []);

  const stop = useCallback(() => {
    utteranceTokenRef.current += 1;
    if (keepaliveRef.current) {
      clearInterval(keepaliveRef.current);
      keepaliveRef.current = null;
    }
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      try {
        window.speechSynthesis.cancel();
      } catch {
        // Ignore
      }
    }
    visemeStateRef.current.target = 'neutral';
    setIsSpeaking(false);
    setIsPaused(false);
  }, []);

  const speak = useCallback(
    (payload, { force = false } = {}) => {
      if (!payload || !payload.text) return;
      hasInteractedRef.current = true;
      setActiveSpeech({
        id: payload.id || 'guide',
        title: payload.title || 'Portfolio Guide',
        text: payload.text,
      });

      if (!soundEnabledRef.current && !force) {
        stop();
        return;
      }

      if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
        return;
      }

      const synth = window.speechSynthesis;
      utteranceTokenRef.current += 1;
      const token = utteranceTokenRef.current;

      if (keepaliveRef.current) {
        clearInterval(keepaliveRef.current);
        keepaliveRef.current = null;
      }
      try {
        synth.cancel();
      } catch {
        // Ignore
      }

      const utt = new SpeechSynthesisUtterance(payload.text);
      if (voiceRef.current) utt.voice = voiceRef.current;
      utt.rate = 0.99;
      utt.pitch = 1.05;
      utt.volume = 1;

      const finish = () => {
        if (utteranceTokenRef.current !== token) return;
        if (keepaliveRef.current) {
          clearInterval(keepaliveRef.current);
          keepaliveRef.current = null;
        }
        visemeStateRef.current.target = 'neutral';
        setIsSpeaking(false);
        setIsPaused(false);
      };

      utt.onstart = () => {
        if (utteranceTokenRef.current !== token) return;
        const now = performance.now();
        visemeStateRef.current.speechStartMs = now;
        visemeStateRef.current.lastBoundaryMs = now;
        setIsSpeaking(true);
        setIsPaused(false);
      };

      utt.onboundary = (event) => {
        if (utteranceTokenRef.current !== token) return;
        if (event.name && event.name !== 'word') return;
        const idx = Math.max(0, event.charIndex || 0);
        const slice = payload.text.slice(idx);
        const match = slice.match(/^([^\s]+)/);
        const word = match ? match[1] : '';
        const nextViseme = classifyWordViseme(word);
        const now = performance.now();
        visemeStateRef.current.lastBoundaryMs = now;
        visemeStateRef.current.target = nextViseme;
        const estWordMs = clamp(word.length * 46, 110, 320);
        visemeStateRef.current.pauseBetweenWordsUntilMs = now + estWordMs;
      };

      utt.onend = finish;
      utt.onerror = finish;

      try {
        synth.speak(utt);
        // Set active speaking immediately for responsive lip/gesture startup even on slow browser engines
        const now = performance.now();
        visemeStateRef.current.speechStartMs = now;
        setIsSpeaking(true);
        setIsPaused(false);

        keepaliveRef.current = setInterval(() => {
          if (utteranceTokenRef.current !== token) return;
          if (synth.speaking && !synth.paused) {
            synth.pause();
            synth.resume();
          }
        }, 11000);
      } catch {
        finish();
      }
    },
    [stop]
  );

  const togglePause = useCallback(() => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
    const synth = window.speechSynthesis;
    if (!isSpeakingRef.current) {
      speak(activeSpeech);
      return;
    }
    if (synth.paused) {
      synth.resume();
      setIsPaused(false);
    } else {
      synth.pause();
      setIsPaused(true);
    }
  }, [activeSpeech, speak]);

  const toggleSound = useCallback(() => {
    hasInteractedRef.current = true;
    setSoundEnabled((prev) => {
      const next = !prev;
      if (!next) {
        utteranceTokenRef.current += 1;
        if (keepaliveRef.current) {
          clearInterval(keepaliveRef.current);
          keepaliveRef.current = null;
        }
        try {
          window.speechSynthesis?.cancel();
        } catch {
          // Ignore
        }
        visemeStateRef.current.target = 'neutral';
        setIsSpeaking(false);
        setIsPaused(false);
      }
      return next;
    });
  }, []);

  // Section scroll-into-view observer (Stage f)
  const lastAutoSectionRef = useRef('home');
  useEffect(() => {
    if (typeof window === 'undefined' || typeof IntersectionObserver === 'undefined') {
      return undefined;
    }
    const elements = SECTION_ORDER.map((id) => document.getElementById(id)).filter(Boolean);
    if (!elements.length) return undefined;

    const ratios = new Map();
    let debounceTimer = null;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          ratios.set(entry.target.id, entry.isIntersecting ? entry.intersectionRatio : 0);
        }
        let bestId = null;
        let bestRatio = 0.28;
        for (const id of SECTION_ORDER) {
          const r = ratios.get(id) || 0;
          if (r > bestRatio) {
            bestRatio = r;
            bestId = id;
          }
        }
        if (!bestId || bestId === lastAutoSectionRef.current) return;
        lastAutoSectionRef.current = bestId;
        setActiveSectionId(bestId);

        if (debounceTimer) clearTimeout(debounceTimer);
        debounceTimer = setTimeout(() => {
          const entry = SECTION_NARRATIONS[bestId];
          if (!entry) return;
          if (!soundEnabledRef.current) {
            setActiveSpeech({ id: bestId, title: entry.title, text: entry.text });
            return;
          }
          if (hasInteractedRef.current) {
            speak({ id: bestId, title: entry.title, text: entry.text });
          } else {
            setActiveSpeech({ id: bestId, title: entry.title, text: entry.text });
          }
        }, 240);
      },
      { threshold: [0.25, 0.45, 0.65], rootMargin: '-8% 0px -18% 0px' }
    );

    elements.forEach((el) => observer.observe(el));
    return () => {
      if (debounceTimer) clearTimeout(debounceTimer);
      observer.disconnect();
    };
  }, [speak]);

  // Wave on load (Stage e)
  const waveStateRef = useRef({
    active: false,
    startMs: 0,
    durationMs: 2550,
  });

  const triggerWave = useCallback(() => {
    if (reducedMotionRef.current) return;
    waveStateRef.current.active = true;
    waveStateRef.current.startMs = performance.now();
    setShowWaveBubble(true);
  }, []);

  useEffect(() => {
    if (reducedMotionRef.current) return undefined;
    const startTimer = setTimeout(() => {
      triggerWave();
    }, 320);
    return () => clearTimeout(startTimer);
  }, [triggerWave]);

  // Auto-hide wave bubble when wave finishes
  useEffect(() => {
    if (!showWaveBubble) return undefined;
    const hideTimer = setTimeout(() => setShowWaveBubble(false), 2650);
    return () => clearTimeout(hideTimer);
  }, [showWaveBubble]);

  // Global cursor follow tracking (Stage c)
  const pointerTargetRef = useRef({
    nx: 0,
    ny: 0,
    lastMoveMs: 0,
    eyeX: 0,
    eyeY: 0,
    headX: 0,
    headY: 0,
  });

  useEffect(() => {
    const updateFromClient = (clientX, clientY) => {
      if (reducedMotionRef.current) return;
      let cx = window.innerWidth * 0.85;
      let cy = window.innerHeight * 0.65;
      if (widgetRef.current) {
        const rect = widgetRef.current.getBoundingClientRect();
        cx = rect.left + rect.width * 0.5;
        cy = rect.top + rect.height * 0.28;
      }
      // Directional normalization so all 4 corners reach full eye travel even from bottom-right dock
      const spanLeft = Math.max(200, cx * 0.62);
      const spanRight = Math.max(95, (window.innerWidth - cx) * 0.82);
      const spanUp = Math.max(170, cy * 0.62);
      const spanDown = Math.max(115, (window.innerHeight - cy) * 0.82);

      const rawX = clamp((clientX - cx) / (clientX < cx ? spanLeft : spanRight), -1, 1);
      const rawY = clamp((clientY - cy) / (clientY < cy ? spanUp : spanDown), -1, 1);
      pointerTargetRef.current.nx = Math.sign(rawX) * Math.pow(Math.abs(rawX), 0.7);
      pointerTargetRef.current.ny = Math.sign(rawY) * Math.pow(Math.abs(rawY), 0.74);
      pointerTargetRef.current.lastMoveMs = performance.now();
    };

    const onPointerMove = (e) => updateFromClient(e.clientX, e.clientY);
    const onTouchMove = (e) => {
      if (e.touches && e.touches[0]) {
        updateFromClient(e.touches[0].clientX, e.touches[0].clientY);
      }
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('touchmove', onTouchMove, { passive: true });
    return () => {
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('touchmove', onTouchMove);
    };
  }, []);

  // 60FPS ANIMATION LOOP (Stages b, c, e, f, g, h)
  useEffect(() => {
    let rafId = 0;
    let lastTs = performance.now();
    let hidden = typeof document !== 'undefined' ? document.hidden : false;

    const blinkState = {
      nextBlinkMs: performance.now() + 2200,
      blinkStartMs: 0,
      blinking: false,
      doubleQueued: false,
    };

    const animState = {
      // Smooth wave/gesture interpolation channels
      rShoulderRot: 0,
      rElbowRot: 0,
      rWristRot: 0,
      lShoulderRot: 0,
      lElbowRot: 0,
      lWristRot: 0,
    };

    const applyMouth = (openAmt, widthAmt, roundAmt, smileAmt, jawBob) => {
      const mGroup = svgRefs.mouthGroup.current;
      const mCavity = svgRefs.mouthCavity.current;
      const mTeeth = svgRefs.mouthTeeth.current;
      const mTongue = svgRefs.mouthTongue.current;
      const mUpper = svgRefs.mouthUpperLip.current;
      const mLower = svgRefs.mouthLowerLip.current;
      const mCrease = svgRefs.mouthCrease.current;
      if (!mCavity || !mUpper || !mLower || !mCrease) return;

      const cy = 156.5;
      const halfW = clamp(15 + widthAmt * 3.8 - roundAmt * 6.5, 6.8, 19.5);
      const innerHalfW = Math.max(4.5, halfW - 2.2);
      const topBow = 154.6 - openAmt * 2.2 - smileAmt * 0.4;
      const botDrop = cy + 1.2 + openAmt * 11.4;
      const cornerY = cy + (smileAmt - 0.35) * -1.4 + openAmt * 1.1;

      if (mGroup) {
        const yBase = Number(pivots.mouthOffsetY || 0);
        mGroup.setAttribute('transform', `translate(0, ${(yBase + jawBob).toFixed(2)})`);
      }

      if (openAmt > 0.06) {
        const cavOp = clamp((openAmt - 0.05) * 3.2, 0, 0.96);
        mCavity.setAttribute('opacity', cavOp.toFixed(2));
        mCavity.setAttribute(
          'd',
          `M${(180 - innerHalfW).toFixed(1)} ${cornerY.toFixed(1)} Q180 ${topBow.toFixed(1)} ${(180 + innerHalfW).toFixed(1)} ${cornerY.toFixed(1)} Q180 ${(botDrop + 1.8).toFixed(1)} ${(180 - innerHalfW).toFixed(1)} ${cornerY.toFixed(1)} Z`
        );

        if (mTeeth) {
          const teethOp = clamp((openAmt - 0.16) * 2.4, 0, 0.92);
          mTeeth.setAttribute('opacity', teethOp.toFixed(2));
          mTeeth.setAttribute(
            'd',
            `M${(180 - innerHalfW * 0.78).toFixed(1)} ${(topBow + 0.8).toFixed(1)} Q180 ${(topBow + 0.1).toFixed(1)} ${(180 + innerHalfW * 0.78).toFixed(1)} ${(topBow + 0.8).toFixed(1)} L${(180 + innerHalfW * 0.65).toFixed(1)} ${(topBow + 3.1).toFixed(1)} Q180 ${(topBow + 2.5).toFixed(1)} ${(180 - innerHalfW * 0.65).toFixed(1)} ${(topBow + 3.1).toFixed(1)} Z`
          );
        }

        if (mTongue) {
          const tongueOp = clamp((openAmt - 0.35) * 2.1, 0, 0.86);
          mTongue.setAttribute('opacity', tongueOp.toFixed(2));
          mTongue.setAttribute('cy', (botDrop - 2.3).toFixed(1));
          mTongue.setAttribute('rx', clamp(innerHalfW * 0.54, 3.6, 8).toFixed(1));
          mTongue.setAttribute('ry', clamp(openAmt * 2.8, 1.4, 3.4).toFixed(1));
        }
      } else {
        mCavity.setAttribute('opacity', '0');
        if (mTeeth) mTeeth.setAttribute('opacity', '0');
        if (mTongue) mTongue.setAttribute('opacity', '0');
      }

      const xL = (180 - halfW).toFixed(1);
      const xR = (180 + halfW).toFixed(1);
      mUpper.setAttribute(
        'd',
        `M${xL} ${cornerY.toFixed(1)} Q174 ${(topBow - 2.5).toFixed(1)} 180 ${(topBow - 0.5).toFixed(1)} Q186 ${(topBow - 2.5).toFixed(1)} ${xR} ${cornerY.toFixed(1)} Q180 ${(topBow + 2.2 - openAmt * 1.4).toFixed(1)} ${xL} ${cornerY.toFixed(1)} Z`
      );

      mLower.setAttribute(
        'd',
        `M${(180 - innerHalfW).toFixed(1)} ${(botDrop - 0.6).toFixed(1)} Q180 ${(botDrop + 7.2).toFixed(1)} ${(180 + innerHalfW).toFixed(1)} ${(botDrop - 0.6).toFixed(1)} Q180 ${(botDrop + 2.6).toFixed(1)} ${(180 - innerHalfW).toFixed(1)} ${(botDrop - 0.6).toFixed(1)} Z`
      );

      mCrease.setAttribute(
        'd',
        `M${(180 - halfW - 0.5).toFixed(1)} ${cornerY.toFixed(1)} Q180 ${(cy + 4.9 - openAmt * 3.2).toFixed(1)} ${(180 + halfW + 0.5).toFixed(1)} ${cornerY.toFixed(1)}`
      );
      mCrease.setAttribute('opacity', openAmt > 0.24 ? '0.28' : '0.95');
    };

    const tick = (now) => {
      if (hidden) return;
      const dt = clamp((now - lastTs) / 1000, 0.001, 0.05);
      lastTs = now;
      const t = now / 1000;
      const isReduced = reducedMotionRef.current;

      // 1) IDLE BREATHING (b)
      const breathPhase = Math.sin(t * 1.65);
      if (svgRefs.breathGroup.current) {
        const dy = breathPhase * -1.75;
        const sy = 1 + breathPhase * 0.0085;
        svgRefs.breathGroup.current.style.transform = `translateY(${dy.toFixed(2)}px) scaleY(${sy.toFixed(4)})`;
      }

      // 2) BLINKING (b)
      let blinkScale = 0;
      if (!blinkState.blinking && now >= blinkState.nextBlinkMs) {
        blinkState.blinking = true;
        blinkState.blinkStartMs = now;
        blinkState.doubleQueued = Math.random() < 0.16;
      }
      if (blinkState.blinking) {
        const elapsed = now - blinkState.blinkStartMs;
        const dur = 165;
        if (elapsed < dur) {
          const p = elapsed / dur;
          blinkScale = Math.sin(p * Math.PI) * 1.05;
        } else {
          blinkState.blinking = false;
          if (blinkState.doubleQueued) {
            blinkState.doubleQueued = false;
            blinkState.nextBlinkMs = now + 130;
          } else {
            blinkState.nextBlinkMs = now + 2200 + Math.random() * 2800;
          }
        }
      }
      if (svgRefs.leftEyelid.current) {
        svgRefs.leftEyelid.current.style.transform = `scaleY(${blinkScale.toFixed(3)})`;
      }
      if (svgRefs.rightEyelid.current) {
        svgRefs.rightEyelid.current.style.transform = `scaleY(${blinkScale.toFixed(3)})`;
      }

      // 3) EYEBROWS subtle expression
      if (svgRefs.eyebrows.current) {
        const waveRaise = waveStateRef.current.active ? -1.4 : 0;
        const speakRaise = isSpeakingRef.current ? Math.sin(t * 2.8) * 0.9 - 0.7 : 0;
        const idleBrow = Math.sin(t * 0.75) * 0.45;
        svgRefs.eyebrows.current.style.transform = `translateY(${(idleBrow + waveRaise + speakRaise).toFixed(2)}px)`;
      }

      // 4) CURSOR FOLLOW EYES (fast, 40-50% width horizontal / ~30% vertical) & SUBTLE HEAD TURN (c)
      const pt = pointerTargetRef.current;
      const idleSinceMove = now - pt.lastMoveMs;
      const targetX = !isReduced && pt.lastMoveMs > 0 && idleSinceMove < 3000 ? pt.nx : 0;
      const targetY = !isReduced && pt.lastMoveMs > 0 && idleSinceMove < 3000 ? pt.ny : 0;

      const eyeSpeedVal = clamp(Number(pivotsRef.current.eyeSpeed ?? 24), 4, 48);
      const eyeRangeVal = clamp(Number(pivotsRef.current.eyeRange ?? 1), 0.4, 1.5);
      const eyeDamp = 1 - Math.exp(-dt * eyeSpeedVal);
      const headDamp = 1 - Math.exp(-dt * 4.6);

      pt.eyeX = lerp(pt.eyeX, targetX, eyeDamp);
      pt.eyeY = lerp(pt.eyeY, targetY, eyeDamp);
      pt.headX = lerp(pt.headX, targetX, headDamp);
      pt.headY = lerp(pt.headY, targetY, headDamp);

      // Sclera ellipse is rx=18.2 (width 36.4) x ry=16.4 (height 32.8).
      // +/-8.8px X (~48% width travel) and +/-5.2px Y (~32% height travel), clamped so pupil (r=6.3) stays inside eye.
      const eyeTx = clamp(pt.eyeX * 8.8 * eyeRangeVal, -10.4, 10.4);
      const eyeTy = clamp(pt.eyeY * 5.2 * eyeRangeVal, -6.2, 6.2);
      if (svgRefs.leftIrisGroup.current) {
        svgRefs.leftIrisGroup.current.style.transform = `translate(${eyeTx.toFixed(2)}px, ${eyeTy.toFixed(2)}px)`;
      }
      if (svgRefs.rightIrisGroup.current) {
        svgRefs.rightIrisGroup.current.style.transform = `translate(${eyeTx.toFixed(2)}px, ${eyeTy.toFixed(2)}px)`;
      }
      // Specular highlights shift subtly with the pupil for natural eye curvature
      const hiTx = eyeTx * 0.62;
      const hiTy = eyeTy * 0.62;
      if (svgRefs.leftHighlightGroup.current) {
        svgRefs.leftHighlightGroup.current.style.transform = `translate(${hiTx.toFixed(2)}px, ${hiTy.toFixed(2)}px)`;
      }
      if (svgRefs.rightHighlightGroup.current) {
        svgRefs.rightHighlightGroup.current.style.transform = `translate(${hiTx.toFixed(2)}px, ${hiTy.toFixed(2)}px)`;
      }

      // Subtle head rotation (idle sway + slight cursor turn <= 3.8deg + wave/speech tilt)
      const idleHeadRot = isReduced ? 0 : Math.sin(t * 0.9) * 1.05;
      const cursorHeadRot = isReduced ? 0 : clamp(pt.headX * 3.4, -3.8, 3.8);
      const cursorHeadY = isReduced ? 0 : pt.headY * 1.25;

      // Wave calculation (e)
      const wave = waveStateRef.current;
      let targetRShoulder = 0;
      let targetRElbow = 0;
      let targetRWrist = 0;
      let waveHeadTilt = 0;

      if (wave.active && !isReduced) {
        const wElapsed = now - wave.startMs;
        if (wElapsed >= wave.durationMs) {
          wave.active = false;
        } else {
          const p = wElapsed / wave.durationMs;
          // 0..0.18 lift, 0.18..0.82 wave 3.5 cycles, 0.82..1.0 lower
          let env = 1;
          if (p < 0.18) env = easeInOutCubic(p / 0.18);
          else if (p > 0.82) env = easeInOutCubic(1 - (p - 0.82) / 0.18);

          const waveOsc = Math.sin(((wElapsed - 250) / 1000) * 13.5);
          const wristOsc = Math.sin(((wElapsed - 250) / 1000) * 13.5 - 0.55);

          // Positive rotation swings viewer-left arm outward & upward cleanly beside head
          targetRShoulder = 118 * env;
          targetRElbow = (-22 + waveOsc * 18) * env;
          targetRWrist = (wristOsc * 16) * env;
          waveHeadTilt = -3.8 * env;
        }
      }

      // Speaking gesture calculation — free arms on both sides now that bag is gone (g)
      let targetLShoulder = 0;
      let targetLElbow = 0;
      let targetLWrist = 0;
      let speechHeadNod = 0;

      if (isSpeakingRef.current && !isReduced && !wave.active) {
        const gCycle = (t * 0.42) % 3;
        const gIndex = Math.floor(gCycle);
        const blend = Math.sin(clamp((gCycle - gIndex) * 2.2, 0, 1) * Math.PI * 0.5);
        const micro = Math.sin(t * 4.4);
        if (gIndex === 0) {
          // Left arm (viewer-right) open-palm explain
          targetLShoulder = -16 * blend + micro * 2.2;
          targetLElbow = -36 * blend + micro * 3.5;
          targetLWrist = 14 * blend + Math.cos(t * 5.2) * 5;
        } else if (gIndex === 1) {
          // Expressive two-hand conversational accent (bag-free viewer-left + viewer-right)
          targetLShoulder = -22 * blend + micro * 2;
          targetLElbow = -24 * blend + micro * 4;
          targetLWrist = 20 * blend + Math.sin(t * 4.9) * 6;
          targetRShoulder = 14 * blend - micro * 1.8;
          targetRElbow = 28 * blend - micro * 2.8;
          targetRWrist = -10 * blend;
        } else {
          // Subtle friendly poise
          targetLShoulder = -10 * blend + micro * 1.8;
          targetLElbow = -44 * blend + micro * 3;
          targetLWrist = 8 * blend + Math.cos(t * 4.2) * 4;
        }
        speechHeadNod = Math.sin(t * 5.4) * 1.4;
      }

      const armDamp = 1 - Math.exp(-dt * 12);
      animState.rShoulderRot = lerp(animState.rShoulderRot, targetRShoulder, armDamp);
      animState.rElbowRot = lerp(animState.rElbowRot, targetRElbow, armDamp);
      animState.rWristRot = lerp(animState.rWristRot, targetRWrist, armDamp);

      animState.lShoulderRot = lerp(animState.lShoulderRot, targetLShoulder, armDamp * 0.75);
      animState.lElbowRot = lerp(animState.lElbowRot, targetLElbow, armDamp * 0.75);
      animState.lWristRot = lerp(animState.lWristRot, targetLWrist, armDamp * 0.75);

      if (svgRefs.head.current) {
        const finalHeadRot = clamp(idleHeadRot + cursorHeadRot + waveHeadTilt + speechHeadNod, -8, 8);
        svgRefs.head.current.style.transform = `translate(${(pt.headX * 0.75).toFixed(2)}px, ${cursorHeadY.toFixed(2)}px) rotate(${finalHeadRot.toFixed(2)}deg)`;
      }

      // Subtle parallax between face-features and hijab-front (c)
      if (svgRefs.faceGroup.current) {
        svgRefs.faceGroup.current.style.transform = `translate(${(pt.headX * 1.55).toFixed(2)}px, ${(pt.headY * 1.2).toFixed(2)}px)`;
      }
      if (svgRefs.hijabFront.current) {
        svgRefs.hijabFront.current.style.transform = `translate(${(pt.headX * 0.45).toFixed(2)}px, ${(pt.headY * 0.4).toFixed(2)}px)`;
      }

      // Viewer-left arm transforms (e & g)
      if (svgRefs.rightUpperArm.current) {
        svgRefs.rightUpperArm.current.style.transform = `rotate(${animState.rShoulderRot.toFixed(2)}deg)`;
      }
      if (svgRefs.rightForearm.current) {
        svgRefs.rightForearm.current.style.transform = `rotate(${animState.rElbowRot.toFixed(2)}deg)`;
      }
      if (svgRefs.rightHand.current) {
        svgRefs.rightHand.current.style.transform = `rotate(${animState.rWristRot.toFixed(2)}deg)`;
      }

      // Viewer-right arm transforms (g)
      if (svgRefs.leftArm.current) {
        svgRefs.leftArm.current.style.transform = `rotate(${animState.lShoulderRot.toFixed(2)}deg)`;
      }
      if (svgRefs.leftForearm.current) {
        svgRefs.leftForearm.current.style.transform = `rotate(${animState.lElbowRot.toFixed(2)}deg)`;
      }
      if (svgRefs.leftHand.current) {
        svgRefs.leftHand.current.style.transform = `rotate(${animState.lWristRot.toFixed(2)}deg)`;
      }

      // 5) VISEME MOUTH MORPH (f)
      const vs = visemeStateRef.current;
      let activeVisemeName = testVisemeRef.current;
      if (activeVisemeName === 'auto') {
        if (!isSpeakingRef.current) {
          activeVisemeName = 'neutral';
        } else {
          const sinceBoundary = now - vs.lastBoundaryMs;
          if (vs.lastBoundaryMs > 0 && sinceBoundary < 360) {
            // Brief consonant ease toward closed at end of predicted word
            if (now > vs.pauseBetweenWordsUntilMs) {
              activeVisemeName = 'closed';
            } else {
              activeVisemeName = vs.target;
            }
          } else {
            // Organic fallback syllable wave when browser SpeechSynthesis lacks boundary events
            const waveSyllable = Math.sin(t * 14.5) * 0.65 + Math.sin(t * 23.2) * 0.35;
            if (waveSyllable < -0.25) activeVisemeName = 'closed';
            else if (waveSyllable < 0.2) activeVisemeName = 'wide';
            else if (waveSyllable < 0.55) activeVisemeName = 'round';
            else activeVisemeName = 'open';
          }
        }
      }

      const tgt = VISEME_TARGETS[activeVisemeName] || VISEME_TARGETS.neutral;
      const mouthDamp = 1 - Math.exp(-dt * 18);
      vs.open = lerp(vs.open, tgt.open, mouthDamp);
      vs.width = lerp(vs.width, tgt.width, mouthDamp);
      vs.round = lerp(vs.round, tgt.round, mouthDamp);
      vs.smile = lerp(vs.smile, tgt.smile, mouthDamp);
      const jawBob = vs.open * 1.4;
      applyMouth(vs.open, vs.width, vs.round, vs.smile, jawBob);

      rafId = window.requestAnimationFrame(tick);
    };

    const onVisibilityChange = () => {
      hidden = document.hidden;
      if (hidden) {
        window.cancelAnimationFrame(rafId);
      } else {
        lastTs = performance.now();
        rafId = window.requestAnimationFrame(tick);
      }
    };

    document.addEventListener('visibilitychange', onVisibilityChange);
    if (!hidden) {
      rafId = window.requestAnimationFrame(tick);
    }

    return () => {
      window.cancelAnimationFrame(rafId);
      document.removeEventListener('visibilitychange', onVisibilityChange);
    };
  }, [pivots.mouthOffsetY, svgRefs]);

  // DRAG & RESIZE INTERACTIONS (Stage d)
  const [isDragging, setIsDragging] = useState(false);

  const startDrag = useCallback((e) => {
    if (e.button !== undefined && e.button !== 0) return;
    // Do not drag if clicking a button or resize grip
    if (e.target.closest('button, [data-no-drag="true"]')) return;
    e.preventDefault();
    const startX = e.clientX;
    const startY = e.clientY;
    const initial = layoutRef.current;
    setIsDragging(true);

    const onMove = (ev) => {
      const dx = ev.clientX - startX;
      const dy = ev.clientY - startY;
      setLayout((prev) =>
        clampLayout({
          ...prev,
          x: initial.x + dx,
          y: initial.y + dy,
        })
      );
    };

    const onUp = () => {
      setIsDragging(false);
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onUp);
      window.removeEventListener('pointercancel', onUp);
    };

    window.addEventListener('pointermove', onMove);
    window.addEventListener('pointerup', onUp);
    window.addEventListener('pointercancel', onUp);
  }, []);

  const startResize = useCallback((e) => {
    if (e.button !== undefined && e.button !== 0) return;
    e.preventDefault();
    e.stopPropagation();
    const startX = e.clientX;
    const startY = e.clientY;
    const initial = layoutRef.current;

    const onMove = (ev) => {
      const dx = ev.clientX - startX;
      const dy = ev.clientY - startY;
      // Top-left handle drags outward/upward to grow, inward/downward to shrink
      const delta = Math.round((-dx - dy) * 0.65);
      const nextWidth = initial.width + delta;
      const clampedNext = clampLayout({ ...initial, width: nextWidth });
      const actualWidthDiff = clampedNext.width - initial.width;
      const actualHeightDiff = Math.round((actualWidthDiff * 4) / 3);
      setLayout(() =>
        clampLayout({
          ...initial,
          width: clampedNext.width,
          x: initial.x - actualWidthDiff,
          y: initial.y - actualHeightDiff,
        })
      );
    };

    const onUp = () => {
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onUp);
      window.removeEventListener('pointercancel', onUp);
    };

    window.addEventListener('pointermove', onMove);
    window.addEventListener('pointerup', onUp);
    window.addEventListener('pointercancel', onUp);
  }, []);

  const stepSize = useCallback((deltaWidth) => {
    setLayout((prev) => {
      const targetW = prev.width + deltaWidth;
      const nextW = clampLayout({ ...prev, width: targetW }).width;
      const diffW = nextW - prev.width;
      const diffH = Math.round((diffW * 4) / 3);
      return clampLayout({
        ...prev,
        width: nextW,
        x: prev.x - diffW,
        y: prev.y - diffH,
      });
    });
  }, []);

  const handleCtrlWheel = useCallback(
    (e) => {
      if (!e.ctrlKey) return;
      e.preventDefault();
      stepSize(e.deltaY < 0 ? 18 : -18);
    },
    [stepSize]
  );

  // Two-finger touch pinch resize
  const pinchStartRef = useRef(null);
  const handleTouchStartPinch = useCallback((e) => {
    if (e.touches && e.touches.length === 2) {
      const a = e.touches[0];
      const b = e.touches[1];
      pinchStartRef.current = {
        dist: Math.hypot(a.clientX - b.clientX, a.clientY - b.clientY),
        width: layoutRef.current.width,
      };
    }
  }, []);

  const handleTouchMovePinch = useCallback((e) => {
    if (e.touches && e.touches.length === 2 && pinchStartRef.current) {
      e.preventDefault();
      const a = e.touches[0];
      const b = e.touches[1];
      const dist = Math.hypot(a.clientX - b.clientX, a.clientY - b.clientY);
      const scale = dist / Math.max(10, pinchStartRef.current.dist);
      const nextWidth = Math.round(pinchStartRef.current.width * scale);
      setLayout((prev) => clampLayout({ ...prev, width: nextWidth }));
    }
  }, []);

  const handleTouchEndPinch = useCallback(() => {
    pinchStartRef.current = null;
  }, []);

  const resetLayout = useCallback(() => {
    setLayout(clampLayout(getDefaultLayout()));
  }, []);

  const toggleFullBody = useCallback(() => {
    setLayout((prev) => ({ ...prev, fullBody: !prev.fullBody }));
  }, []);

  const toggleMinimized = useCallback(() => {
    setLayout((prev) => clampLayout({ ...prev, minimized: !prev.minimized }));
  }, []);

  const resetPivots = useCallback(() => setPivots(DEFAULT_PIVOTS), []);

  const forceSpeakSample = useCallback(() => {
    const entry = SECTION_NARRATIONS[activeSectionId] || SECTION_NARRATIONS.home;
    speak(
      {
        id: activeSectionId,
        title: entry.title,
        text: entry.text,
      },
      { force: true }
    );
  }, [activeSectionId, speak]);

  return {
    widgetRef,
    svgRefs,
    layout,
    isDragging,
    startDrag,
    startResize,
    stepSize,
    handleCtrlWheel,
    handleTouchStartPinch,
    handleTouchMovePinch,
    handleTouchEndPinch,
    resetLayout,
    toggleFullBody,
    toggleMinimized,
    soundEnabled,
    toggleSound,
    isSpeaking,
    isPaused,
    activeSpeech,
    activeSectionId,
    speak,
    stop,
    togglePause,
    forceSpeakSample,
    showWaveBubble,
    triggerWave,
    reducedMotion,
    debugMode,
    pivots,
    setPivots,
    resetPivots,
    testViseme,
    setTestViseme,
  };
}
