"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

export default function ChapterRuleDivider({ label }) {
  const wrapRef = useRef(null);
  const lineRef = useRef(null);

  useEffect(() => {
    const onLoad = () => ScrollTrigger.refresh();
    window.addEventListener("load", onLoad);
    return () => window.removeEventListener("load", onLoad);
  }, []);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
        if (!lineRef.current) return;
        gsap.set(lineRef.current, { scaleX: 0, transformOrigin: "left" });
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: wrapRef.current,
            start: "top 85%",
            end: "top 45%",
            scrub: 0.4,
          },
        });
        tl.to(lineRef.current, { scaleX: 1, ease: "none" });
      });
      return () => mm.revert();
    },
    { scope: wrapRef }
  );

  return (
    <div ref={wrapRef} className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
      <div className="flex items-center gap-4">
        {label && (
          <span className="text-[11px] font-mono uppercase tracking-[0.14em] text-labelGray dark:text-gray-400 shrink-0">
            {label}
          </span>
        )}
        <div className="relative flex-1 h-px bg-gray-200 dark:bg-white/10 overflow-hidden">
          <div ref={lineRef} className="absolute inset-0 bg-tertiary hidden lg:block" />
        </div>
      </div>
    </div>
  );
}
