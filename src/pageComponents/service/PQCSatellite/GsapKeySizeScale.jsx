"use client";

import React, { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

export default function GsapKeySizeScale({
  subtitle = "Why middle boxes and constrained hardware need real-path testing",
}) {
  const boxRef = useRef(null);
  const mlkemBarRef = useRef(null);
  const x25519BarRef = useRef(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        if (!mlkemBarRef.current || !x25519BarRef.current) return;
        gsap.set(mlkemBarRef.current, { scaleX: 0.08, transformOrigin: "left" });
        gsap.set(x25519BarRef.current, { scaleX: 0.08, transformOrigin: "left" });

        gsap
          .timeline({
            scrollTrigger: {
              trigger: boxRef.current,
              start: "top 82%",
              end: "top 40%",
              scrub: 0.5,
            },
          })
          .to(mlkemBarRef.current, { scaleX: 1, ease: "none" }, 0)
          .to(x25519BarRef.current, { scaleX: 1, ease: "none" }, 0);
      });

      return () => mm.revert();
    },
    { scope: boxRef }
  );

  return (
    <div
      ref={boxRef}
      className="rounded-2xl border border-white/15 bg-black/25 p-5 sm:p-7 space-y-6"
    >
      <div>
        <h3 className="font-outfit font-bold text-lg text-white">
          Public Key Size Comparison
        </h3>
        <p className="text-xs text-gray-300 font-nunitoSans mt-1">{subtitle}</p>
      </div>

      <div className="space-y-5 font-mono tabular-nums">
        <div className="space-y-2">
          <div className="flex flex-wrap items-baseline justify-between gap-x-2 gap-y-1 text-xs sm:text-sm">
            <span className="text-white font-semibold">ML-KEM-768 (FIPS 203)</span>
            <span className="text-tertiary font-bold">1,184 B</span>
          </div>
          <div className="h-6 rounded bg-white/10 overflow-hidden">
            <div
              ref={mlkemBarRef}
              className="h-full w-full bg-tertiary rounded will-change-transform"
            />
          </div>
        </div>

        <div className="space-y-2">
          <div className="flex flex-wrap items-baseline justify-between gap-x-2 gap-y-1 text-xs sm:text-sm">
            <span className="text-gray-200">X25519 (classical)</span>
            <span className="text-gray-200 font-bold">32 B</span>
          </div>
          <div className="h-6 rounded bg-white/10 overflow-hidden">
            <div
              ref={x25519BarRef}
              className="h-full bg-white/80 rounded will-change-transform"
              style={{ width: `${(32 / 1184) * 100}%`, minWidth: "6px" }}
            />
          </div>
        </div>
      </div>

      <div className="pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-2 text-xs font-mono text-gray-300">
        <span>Scale ratio</span>
        <span className="text-white font-bold tabular-nums">37× larger public key</span>
      </div>
    </div>
  );
}
