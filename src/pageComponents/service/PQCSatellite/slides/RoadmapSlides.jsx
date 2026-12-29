"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import GsapPinnedRoadmapStack from "../GsapPinnedRoadmapStack";
import { SpotlightCard } from "../CursorLiveLayer";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const HORIZON_YEARS = ["2026", "2029", "2033", "2066"];

export default function RoadmapSlideDeck({
  mode = "pinned-stack",
  title,
  intro,
  steps = [],
  binderTitle,
  binderSummary,
  binderPoints = [],
}) {
  const sectionRef = useRef(null);
  const progressRef = useRef(null);
  const [activeIdx, setActiveIdx] = useState(0);

  useEffect(() => {
    const onLoad = () => ScrollTrigger.refresh();
    window.addEventListener("load", onLoad);
    return () => window.removeEventListener("load", onLoad);
  }, []);

  useGSAP(
    () => {
      if (mode === "pinned-stack") return;
      const mm = gsap.matchMedia();

      mm.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
        if (mode === "calm-rail" && progressRef.current) {
          gsap.set(progressRef.current, { scaleX: 0, transformOrigin: "left" });
          const tl = gsap.timeline({
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top 65%",
              end: "bottom 65%",
              scrub: 0.4,
            },
          });
          tl.to(progressRef.current, { scaleX: 1, ease: "none" });
        }

        const stepEls = gsap.utils.toArray(".roadmap-slide-step", sectionRef.current);
        stepEls.forEach((el, idx) => {
          ScrollTrigger.create({
            trigger: el,
            start: "top 60%",
            end: "bottom 40%",
            onEnter: () => setActiveIdx(idx),
            onEnterBack: () => setActiveIdx(idx),
          });
        });
      });

      mm.add("(max-width: 1023px) and (prefers-reduced-motion: no-preference)", () => {
        const stepEls = gsap.utils.toArray(".roadmap-slide-step", sectionRef.current);
        if (!stepEls.length) return;
        gsap.fromTo(
          stepEls,
          { y: 14, opacity: 0.88 },
          {
            y: 0,
            opacity: 1,
            duration: 0.4,
            stagger: 0.05,
            ease: "power2.out",
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top 85%",
              once: true,
            },
          }
        );
      });

      return () => mm.revert();
    },
    { scope: sectionRef, dependencies: [mode, steps.length] }
  );

  if (mode === "pinned-stack") {
    return <GsapPinnedRoadmapStack title={title} intro={intro} steps={steps} />;
  }

  if (mode === "sticky-binder") {
    return (
      <section ref={sectionRef} className="py-20 sm:py-24 border-b border-gray-200 dark:border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-5 lg:sticky lg:top-28 p-6 rounded-lg bg-white dark:bg-secondary border border-gray-200 dark:border-white/10 space-y-4">
              <div className="text-xs font-mono uppercase tracking-[0.14em] text-emerald-800 dark:text-tertiary font-semibold">
                {binderTitle || "Migration Binder"}
              </div>
              <h2 className="text-2xl sm:text-3xl font-bold font-outfit text-secondary dark:text-white">
                {title}
              </h2>
              <p className="text-sm font-nunitoSans text-labelGray dark:text-gray-300 leading-relaxed">
                {binderSummary || intro}
              </p>
              {binderPoints.length > 0 && (
                <ul className="space-y-2 pt-2 border-t border-gray-200 dark:border-white/10 text-xs font-mono text-secondary dark:text-gray-200">
                  {binderPoints.map((pt) => (
                    <li key={pt}>{pt}</li>
                  ))}
                </ul>
              )}
            </div>

            <div className="lg:col-span-7 space-y-4">
              {steps.map((step, idx) => (
                <div
                  key={step.title}
                  className={`roadmap-slide-step p-6 rounded-lg border transition-colors ${
                    idx === activeIdx
                      ? "border-tertiary bg-white dark:bg-white/[0.06]"
                      : "border-gray-200 dark:border-white/10 bg-white/80 dark:bg-white/5"
                  }`}
                >
                  <span className="font-mono text-xs font-bold tabular-nums text-emerald-800 dark:text-tertiary">
                    STEP {String(idx + 1).padStart(2, "0")}
                  </span>
                  <h3 className="font-outfit font-bold text-xl text-secondary dark:text-white mt-1">
                    {step.title}
                  </h3>
                  <p className="text-sm font-nunitoSans text-labelGray dark:text-gray-300 leading-relaxed mt-2">
                    {step.body}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    );
  }

  if (mode === "calm-rail") {
    return (
      <section ref={sectionRef} className="py-20 sm:py-24 border-b border-gray-200 dark:border-white/10">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="lg:sticky lg:top-20 z-10 bg-primary/95 dark:bg-secondary/95 py-3 space-y-3 border-b border-gray-200 dark:border-white/10">
            <h2 className="text-3xl sm:text-4xl font-bold font-outfit tracking-[-0.02em] text-secondary dark:text-white">
              {title}
            </h2>
            <p className="text-base font-nunitoSans text-labelGray dark:text-gray-300">{intro}</p>
            <div className="h-1 w-full bg-gray-200 dark:bg-white/10 rounded-full overflow-hidden">
              <div ref={progressRef} className="h-full bg-tertiary" />
            </div>
          </div>

          <div className="space-y-4">
            {steps.map((step, idx) => (
              <div
                key={step.title}
                className="roadmap-slide-step p-6 rounded-lg bg-white/80 dark:bg-white/5 border border-gray-200 dark:border-white/10 space-y-2"
              >
                <span className="font-mono text-xs font-bold tabular-nums text-emerald-800 dark:text-tertiary">
                  PHASE {String(idx + 1).padStart(2, "0")}
                </span>
                <h3 className="font-outfit font-bold text-xl text-secondary dark:text-white">
                  {step.title}
                </h3>
                <p className="text-sm font-nunitoSans text-labelGray dark:text-gray-300 leading-relaxed">
                  {step.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }

  if (mode === "horizon-rail") {
    const activeHorizon = Math.min(
      HORIZON_YEARS.length - 1,
      Math.floor((activeIdx / Math.max(1, steps.length - 1)) * (HORIZON_YEARS.length - 1))
    );
    return (
      <section ref={sectionRef} className="py-20 sm:py-24 border-b border-gray-200 dark:border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="max-w-3xl space-y-2">
              <h2 className="text-3xl sm:text-4xl font-bold font-outfit tracking-[-0.02em] text-secondary dark:text-white">
                {title}
              </h2>
              <p className="text-base font-nunitoSans text-labelGray dark:text-gray-300">{intro}</p>
            </div>
            <div className="flex items-center gap-2 font-mono text-xs tabular-nums">
              {HORIZON_YEARS.map((yr, i) => (
                <span
                  key={yr}
                  className={`px-2.5 py-1 rounded border ${
                    i <= activeHorizon
                      ? "border-tertiary bg-tertiary/15 text-emerald-800 dark:text-tertiary font-bold"
                      : "border-gray-200 dark:border-white/10 text-labelGray dark:text-gray-400"
                  }`}
                >
                  {yr}
                </span>
              ))}
            </div>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
            {steps.map((step, idx) => (
              <div
                key={step.title}
                className="roadmap-slide-step p-6 rounded-lg bg-white/80 dark:bg-white/5 border border-gray-200 dark:border-white/10 space-y-2"
              >
                <span className="font-mono text-xs font-bold tabular-nums text-emerald-800 dark:text-tertiary">
                  STEP {String(idx + 1).padStart(2, "0")}
                </span>
                <h3 className="font-outfit font-bold text-lg text-secondary dark:text-white">
                  {step.title}
                </h3>
                <p className="text-sm font-nunitoSans text-labelGray dark:text-gray-300 leading-relaxed">
                  {step.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }

  // terminal-deck & stage-escalator
  const isTerminal = mode === "terminal-deck";
  return (
    <section
      ref={sectionRef}
      className={`py-20 sm:py-24 border-b ${
        isTerminal
          ? "bg-secondary text-white border-white/10"
          : "border-gray-200 dark:border-white/10"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="max-w-3xl space-y-3">
          <h2
            className={`text-3xl sm:text-4xl font-bold font-outfit tracking-[-0.02em] ${
              isTerminal ? "text-white" : "text-secondary dark:text-white"
            }`}
          >
            {title}
          </h2>
          <p
            className={`text-base sm:text-lg font-nunitoSans leading-relaxed ${
              isTerminal ? "text-gray-300" : "text-labelGray dark:text-gray-300"
            }`}
          >
            {intro}
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {steps.map((step, idx) => (
            <div
              key={step.title}
              className={`roadmap-slide-step p-6 rounded-lg border space-y-2.5 transition-colors ${
                isTerminal
                  ? "bg-white/[0.04] border-white/15"
                  : idx <= activeIdx
                  ? "bg-white dark:bg-secondary border-tertiary"
                  : "bg-white/80 dark:bg-white/5 border-gray-200 dark:border-white/10"
              }`}
            >
              <span className="font-mono text-xs font-bold tabular-nums text-tertiary">
                {mode === "stage-escalator"
                  ? `STAGE ${String(idx).padStart(2, "0")}`
                  : `STEP ${String(idx + 1).padStart(2, "0")}`}
              </span>
              <h3
                className={`font-outfit font-bold text-lg ${
                  isTerminal ? "text-white" : "text-secondary dark:text-white"
                }`}
              >
                {step.title}
              </h3>
              <p
                className={`text-sm font-nunitoSans leading-relaxed ${
                  isTerminal ? "text-gray-300" : "text-labelGray dark:text-gray-300"
                }`}
              >
                {step.body}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
