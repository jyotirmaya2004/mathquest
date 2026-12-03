"use client";

import { useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { Icon } from "@/components/ui/Icon";

gsap.registerPlugin(useGSAP);

export function HeroScene() {
  const containerRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from(".hero-stagger", {
          y: 28,
          opacity: 0,
          duration: 1.05,
          stagger: 0.14,
          ease: "power3.out",
        });

        gsap.to(".portal-ring", {
          rotation: 360,
          duration: 36,
          repeat: -1,
          ease: "none",
          transformOrigin: "50% 50%",
        });

        gsap.to(".portal-ring-reverse", {
          rotation: -360,
          duration: 24,
          repeat: -1,
          ease: "none",
          transformOrigin: "50% 50%",
        });

        gsap.to(".scroll-cue", {
          y: 8,
          duration: 1.6,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
        });
      });
    },
    { scope: containerRef }
  );

  return (
    <section
      ref={containerRef}
      className="relative flex min-h-screen w-full items-center justify-center overflow-hidden px-6 pt-20"
    >
      {/* Atmospheric radial glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_42%,rgba(166,124,30,0.10),rgba(15,118,110,0.04)_38%,transparent_72%)]"
      />

      {/* Procedural Fantasy Kingdom & Sacred Portal SVG */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1440 900"
        preserveAspectRatio="xMidYMid slice"
        className="pointer-events-none absolute inset-0 h-full w-full opacity-55"
      >
        <defs>
          <linearGradient id="skyGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#38bdf8" stopOpacity="0" />
            <stop offset="65%" stopColor="#7dd3fc" stopOpacity="0.25" />
            <stop offset="100%" stopColor="#bae6fd" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="goldGlow" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#a67c1e" stopOpacity="0.65" />
            <stop offset="100%" stopColor="#0f766e" stopOpacity="0.3" />
          </linearGradient>
        </defs>

        <rect width="1440" height="900" fill="url(#skyGrad)" />

        {/* Distant Mountains */}
        <path
          d="M0 640 L210 430 L420 580 L680 360 L920 550 L1180 400 L1440 590 L1440 900 L0 900 Z"
          fill="#f1eee6"
        />
        <path
          d="M0 710 L290 520 L540 660 L790 480 L1080 650 L1320 510 L1440 620 L1440 900 L0 900 Z"
          fill="#ebe6da"
        />

        {/* Ancient Temple Silhouette */}
        <g transform="translate(720, 470)" opacity="0.55">
          <polygon points="-90,110 90,110 70,40 -70,40" fill="#dfd9c9" />
          <polygon points="-60,40 60,40 42,-20 -42,-20" fill="#d5cebc" />
          <polygon points="-32,-20 32,-20 0,-75" fill="#cbc3ae" />
          <rect x="-18" y="55" width="36" height="55" fill="#ffffff" />
        </g>

        {/* Sacred Geometry Portal */}
        <g transform="translate(720, 390)">
          <circle
            className="portal-ring"
            r="175"
            fill="none"
            stroke="url(#goldGlow)"
            strokeWidth="1.4"
            strokeDasharray="8 10"
          />
          <circle
            className="portal-ring-reverse"
            r="138"
            fill="none"
            stroke="#a67c1e"
            strokeOpacity="0.35"
            strokeWidth="1"
            strokeDasharray="3 8"
          />
          <polygon
            className="portal-ring"
            points="0,-112 97,56 -97,56"
            fill="none"
            stroke="#a67c1e"
            strokeOpacity="0.28"
            strokeWidth="1"
          />
          <polygon
            className="portal-ring-reverse"
            points="0,112 97,-56 -97,-56"
            fill="none"
            stroke="#0f766e"
            strokeOpacity="0.24"
            strokeWidth="1"
          />
        </g>
      </svg>

      {/* Hero Content */}
      <div className="relative z-10 mx-auto flex max-w-3xl flex-col items-center text-center">
        <p className="hero-stagger mb-5 inline-flex items-center gap-2 rounded-full bg-[#a67c1e]/10 px-4 py-1.5 text-[11px] font-medium tracking-[0.24em] text-[#a67c1e] uppercase">
          <Icon name="Sparkles" className="h-3.5 w-3.5" />
          Ancient Indian Mathematical Heritage
        </p>

        <h1 className="hero-stagger font-display text-4xl font-semibold tracking-[0.14em] text-[#111827] sm:text-6xl md:text-7xl">
          VEDIC MATH QUEST
        </h1>

        <p className="hero-stagger mt-6 max-w-xl text-base font-normal tracking-wide text-[#5b6270] sm:text-lg">
          Master the ancient art of calculation.
        </p>

        <div className="hero-stagger mt-10 flex flex-col items-center gap-4 sm:flex-row">
          <Link
            href="/game"
            className="gold-glow inline-flex items-center gap-3 rounded-full bg-[#a67c1e] px-8 py-4 text-xs font-semibold tracking-[0.2em] text-white uppercase transition-transform duration-300 hover:scale-[1.03] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#111827]"
          >
            <Icon name="Compass" className="h-4 w-4" />
            START ADVENTURE
          </Link>

          <Link
            href="/techniques"
            className="inline-flex items-center gap-3 rounded-full bg-[#f8f7f4] px-8 py-4 text-xs font-semibold tracking-[0.2em] text-[#111827] uppercase transition-colors duration-300 hover:bg-[#efece4]"
          >
            <Icon name="BookOpen" className="h-4 w-4 text-[#a67c1e]" />
            EXPLORE TECHNIQUES
          </Link>
        </div>
      </div>

      {/* Scroll Indicator */}
      <a
        href="#realms"
        aria-label="Scroll to realms"
        className="scroll-cue absolute bottom-8 left-1/2 -translate-x-1/2 text-[#a67c1e]/80 transition-colors hover:text-[#a67c1e]"
      >
        <Icon name="ChevronDown" className="h-6 w-6" />
      </a>
    </section>
  );
}
