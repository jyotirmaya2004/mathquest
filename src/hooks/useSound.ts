"use client";

import { useCallback, useRef } from "react";

export function useSound(enabled: boolean) {
  const ctxRef = useRef<AudioContext | null>(null);

  const getCtx = useCallback((): AudioContext | null => {
    if (!enabled || typeof window === "undefined") return null;
    if (!ctxRef.current) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext })
          .webkitAudioContext;
      if (AudioCtx) {
        ctxRef.current = new AudioCtx();
      }
    }
    if (ctxRef.current?.state === "suspended") {
      void ctxRef.current.resume();
    }
    return ctxRef.current;
  }, [enabled]);

  const playTone = useCallback(
    (
      freq: number,
      duration: number,
      type: OscillatorType = "sine",
      gainVal = 0.08,
      delay = 0
    ) => {
      const ctx = getCtx();
      if (!ctx) return;

      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, ctx.currentTime + delay);

      gain.gain.setValueAtTime(0.001, ctx.currentTime + delay);
      gain.gain.exponentialRampToValueAtTime(
        gainVal,
        ctx.currentTime + delay + 0.02
      );
      gain.gain.exponentialRampToValueAtTime(
        0.0001,
        ctx.currentTime + delay + duration
      );

      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(ctx.currentTime + delay);
      osc.stop(ctx.currentTime + delay + duration + 0.02);
    },
    [getCtx]
  );

  const playCorrect = useCallback(() => {
    playTone(523.25, 0.14, "triangle", 0.09, 0);
    playTone(659.25, 0.18, "triangle", 0.09, 0.07);
    playTone(783.99, 0.24, "sine", 0.08, 0.14);
  }, [playTone]);

  const playWrong = useCallback(() => {
    playTone(196, 0.18, "sawtooth", 0.06, 0);
    playTone(146.83, 0.25, "sawtooth", 0.05, 0.09);
  }, [playTone]);

  const playClick = useCallback(() => {
    playTone(440, 0.07, "sine", 0.04, 0);
  }, [playTone]);

  const playVictory = useCallback(() => {
    playTone(523.25, 0.16, "triangle", 0.1, 0);
    playTone(659.25, 0.16, "triangle", 0.1, 0.1);
    playTone(783.99, 0.18, "triangle", 0.1, 0.2);
    playTone(1046.5, 0.45, "sine", 0.11, 0.32);
  }, [playTone]);

  return { playCorrect, playWrong, playClick, playVictory };
}
