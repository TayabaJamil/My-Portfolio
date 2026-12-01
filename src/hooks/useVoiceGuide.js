import { useCallback, useEffect, useRef, useState } from 'react';

const PREFERRED_FEMALE_VOICES = [
  'aria',
  'jenny',
  'sonia',
  'libby',
  'zira',
  'samantha',
  'victoria',
  'karen',
  'moira',
  'tessa',
  'google uk english female',
  'google us english',
  'female',
];

function pickEnglishFemaleVoice(voices) {
  if (!voices || voices.length === 0) return null;
  const englishVoices = voices.filter((v) => v.lang?.toLowerCase().startsWith('en'));
  const pool = englishVoices.length > 0 ? englishVoices : voices;

  for (const hint of PREFERRED_FEMALE_VOICES) {
    const match = pool.find((v) => v.name.toLowerCase().includes(hint));
    if (match) return match;
  }
  return pool[0];
}

export function useVoiceGuide() {
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [autoSpeakOnNav, setAutoSpeakOnNav] = useState(true);
  const [activeSpeech, setActiveSpeech] = useState({
    id: 'ready',
    title: 'AI Portfolio Guide Ready',
    badge: 'Tap Intro or Any Section',
    action: 'idle',
    text: "Click 'Play Introduction' or tap any Experience, Project, or Skill to hear Tayaba's interactive voice walkthrough.",
  });

  const voicesRef = useRef([]);
  const keepAliveRef = useRef(null);
  const fallbackTimerRef = useRef(null);
  const speechIdRef = useRef(0);

  const clearTimers = useCallback(() => {
    if (keepAliveRef.current) {
      clearInterval(keepAliveRef.current);
      keepAliveRef.current = null;
    }
    if (fallbackTimerRef.current) {
      clearTimeout(fallbackTimerRef.current);
      fallbackTimerRef.current = null;
    }
  }, []);

  useEffect(() => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;

    const loadVoices = () => {
      voicesRef.current = window.speechSynthesis.getVoices();
    };
    loadVoices();
    window.speechSynthesis.addEventListener('voiceschanged', loadVoices);

    return () => {
      clearTimers();
      window.speechSynthesis.removeEventListener('voiceschanged', loadVoices);
      window.speechSynthesis.cancel();
    };
  }, [clearTimers]);

  const stop = useCallback(() => {
    speechIdRef.current += 1;
    clearTimers();
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    setIsSpeaking(false);
    setIsPaused(false);
  }, [clearTimers]);

  const speak = useCallback(
    ({ id, title, badge, action = 'explaining', text }) => {
      if (!text) return;
      const runId = ++speechIdRef.current;
      clearTimers();

      setActiveSpeech({
        id: id || 'custom',
        title: title || 'AI Guide',
        badge: badge || 'Voice Narration',
        action,
        text,
      });

      if (isMuted) {
        setIsSpeaking(true);
        setIsPaused(false);
        const silentDuration = Math.min(9000, Math.max(3500, text.length * 42));
        fallbackTimerRef.current = setTimeout(() => {
          if (speechIdRef.current === runId) {
            setIsSpeaking(false);
          }
        }, silentDuration);
        return;
      }

      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        try {
          window.speechSynthesis.cancel();
          const utterance = new SpeechSynthesisUtterance(text);
          const available =
            voicesRef.current.length > 0
              ? voicesRef.current
              : window.speechSynthesis.getVoices();
          const chosenVoice = pickEnglishFemaleVoice(available);

          if (chosenVoice) {
            utterance.voice = chosenVoice;
            utterance.lang = chosenVoice.lang || 'en-US';
          } else {
            utterance.lang = 'en-US';
          }

          utterance.rate = 1.02;
          utterance.pitch = 1.08;
          utterance.volume = 1;

          utterance.onstart = () => {
            if (speechIdRef.current !== runId) return;
            setIsSpeaking(true);
            setIsPaused(false);
          };

          utterance.onend = () => {
            if (speechIdRef.current !== runId) return;
            clearTimers();
            setIsSpeaking(false);
            setIsPaused(false);
          };

          utterance.onerror = () => {
            if (speechIdRef.current !== runId) return;
            clearTimers();
            setIsSpeaking(false);
            setIsPaused(false);
          };

          setIsSpeaking(true);
          setIsPaused(false);
          window.speechSynthesis.speak(utterance);

          // Prevent Chrome's long-utterance pause issue
          keepAliveRef.current = setInterval(() => {
            if (
              window.speechSynthesis.speaking &&
              !window.speechSynthesis.paused
            ) {
              window.speechSynthesis.pause();
              window.speechSynthesis.resume();
            }
          }, 11000);
          return;
        } catch {
          // Fall through to visual-only caption timer
        }
      }

      setIsSpeaking(true);
      fallbackTimerRef.current = setTimeout(() => {
        if (speechIdRef.current === runId) {
          setIsSpeaking(false);
        }
      }, 6000);
    },
    [clearTimers, isMuted]
  );

  const togglePause = useCallback(() => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
    if (!isSpeaking) return;
    if (isPaused) {
      window.speechSynthesis.resume();
      setIsPaused(false);
    } else {
      window.speechSynthesis.pause();
      setIsPaused(true);
    }
  }, [isPaused, isSpeaking]);

  const toggleMute = useCallback(() => {
    setIsMuted((prev) => {
      const next = !prev;
      if (next && typeof window !== 'undefined' && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel();
        clearTimers();
        setIsSpeaking(false);
        setIsPaused(false);
      }
      return next;
    });
  }, [clearTimers]);

  return {
    isSpeaking,
    isPaused,
    isMuted,
    autoSpeakOnNav,
    setAutoSpeakOnNav,
    activeSpeech,
    speak,
    stop,
    togglePause,
    toggleMute,
  };
}
