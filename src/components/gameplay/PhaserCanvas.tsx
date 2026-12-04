"use client";

import {
  forwardRef,
  useEffect,
  useImperativeHandle,
  useRef,
} from "react";
import type { ForestGameplayScene } from "@/game/scenes/ForestGameplayScene";

export interface PhaserCanvasHandle {
  triggerCorrect: () => void;
  triggerWrong: () => void;
}

interface PhaserCanvasProps {
  isBoss?: boolean;
}

export const PhaserCanvas = forwardRef<PhaserCanvasHandle, PhaserCanvasProps>(
  function PhaserCanvas({ isBoss = false }, ref) {
    const containerRef = useRef<HTMLDivElement>(null);
    const sceneRef = useRef<ForestGameplayScene | null>(null);

    useImperativeHandle(ref, () => ({
      triggerCorrect() {
        sceneRef.current?.triggerCorrectEffect();
      },
      triggerWrong() {
        sceneRef.current?.triggerWrongEffect();
      },
    }));

    useEffect(() => {
      let destroyed = false;
      let gameInstance: import("phaser").Game | null = null;

      async function boot() {
        if (!containerRef.current) return;
        const Phaser = await import("phaser");
        const { ForestGameplayScene } = await import(
          "@/game/scenes/ForestGameplayScene"
        );
        if (destroyed || !containerRef.current) return;

        const scene = new ForestGameplayScene(isBoss);
        sceneRef.current = scene;

        gameInstance = new Phaser.Game({
          type: Phaser.AUTO,
          parent: containerRef.current,
          width: 800,
          height: 220,
          transparent: false,
          backgroundColor: "#070d12",
          scale: {
            mode: Phaser.Scale.FIT,
            autoCenter: Phaser.Scale.CENTER_BOTH,
          },
          scene: [scene],
        });
      }

      void boot();

      return () => {
        destroyed = true;
        sceneRef.current = null;
        gameInstance?.destroy(true);
      };
    }, [isBoss]);

    return (
      <div
        ref={containerRef}
        className="w-full overflow-hidden rounded-2xl border border-[#0f172a]/10 bg-[#070d12] shadow-md"
      />
    );
  }
);
