"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { MagneticWrap } from "./CursorLiveLayer";

gsap.registerPlugin(ScrollTrigger, useGSAP);

export default function GsapPinnedRoadmapStack({
  title,
  intro,
  steps = [],
  magneticSteps = false,
}) {
  const sectionRef = useRef(null);
  const progressBarRef = useRef(null);
  const scrollTriggerRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPinnedMode, setIsPinnedMode] = useState(false);

  useEffect(() => {
    const handleLoad = () => {
      ScrollTrigger.refresh();
    };
    window.addEventListener("load", handleLoad);
    return () => window.removeEventListener("load", handleLoad);
  }, []);

  const handleStepClick = (idx) => {
    const st = scrollTriggerRef.current;
    if (!st || steps.length <= 1) return;
    const progress = idx / (steps.length - 1);
    const targetY = st.start + progress * (st.end - st.start);
    window.scrollTo({ top: targetY, behavior: "smooth" });
  };

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add(
        "(min-width: 1024px) and (prefers-reduced-motion: no-preference)",
        () => {
          setIsPinnedMode(true);
          const cards = gsap.utils.toArray(".gsap-roadmap-card", sectionRef.current);
          if (cards.length <= 1) return undefined;

          // Position cards 2..N below the stage before scroll starts
          cards.forEach((card, i) => {
            if (i === 0) {
              gsap.set(card, { yPercent: 0, y: 0, scale: 1, opacity: 1, zIndex: 1 });
            } else {
              gsap.set(card, {
                yPercent: 112,
                y: 0,
                scale: 0.98,
                opacity: 0,
                zIndex: i + 1,
              });
            }
          });

          if (progressBarRef.current) {
            gsap.set(progressBarRef.current, { scaleX: 1 / cards.length, transformOrigin: "left" });
          }

          const tl = gsap.timeline({
            scrollTrigger: {
              trigger: sectionRef.current,
              pin: true,
              pinSpacing: true,
              anticipatePin: 1,
              start: "top 88px",
              end: () => `+=${(cards.length - 1) * 420}`,
              scrub: 0.6,
              invalidateOnRefresh: true,
              onUpdate: (self) => {
                const idx = Math.min(
                  cards.length - 1,
                  Math.max(0, Math.round(self.progress * (cards.length - 1)))
                );
                setActiveIndex(idx);
                if (progressBarRef.current) {
                  gsap.set(progressBarRef.current, {
                    scaleX: (1 + self.progress * (cards.length - 1)) / cards.length,
                  });
                }
              },
            },
          });

          scrollTriggerRef.current = tl.scrollTrigger;

          cards.forEach((card, i) => {
            if (i === 0) return;

            // Slide incoming card cleanly upward into focus
            tl.to(
              card,
              {
                yPercent: 0,
                scale: 1,
                opacity: 1,
                duration: 1,
                ease: "none",
              },
              i - 1
            );

            // Gently tuck already-stacked cards upward and back for depth
            for (let prev = 0; prev < i; prev += 1) {
              const depth = i - prev;
              tl.to(
                cards[prev],
                {
                  y: -14 * Math.min(depth, 3),
                  scale: Math.max(0.88, 1 - depth * 0.04),
                  opacity: Math.max(0.2, 1 - depth * 0.28),
                  duration: 1,
                  ease: "none",
                },
                i - 1
              );
            }
          });

          return () => {
            scrollTriggerRef.current = null;
            setIsPinnedMode(false);
          };
        }
      );

      mm.add(
        "(max-width: 1023px) and (prefers-reduced-motion: no-preference)",
        () => {
          setIsPinnedMode(false);
          const mobileSteps = gsap.utils.toArray(".gsap-mobile-roadmap-step", sectionRef.current);
          if (mobileSteps.length > 0) {
            gsap.from(mobileSteps, {
              y: 18,
              opacity: 0,
              duration: 0.45,
              stagger: 0.08,
              ease: "power2.out",
              scrollTrigger: {
                trigger: ".gsap-mobile-roadmap-list",
                start: "top 85%",
                once: true,
              },
            });
          }
        }
      );

      mm.add("(prefers-reduced-motion: reduce)", () => {
        setIsPinnedMode(false);
      });

      return () => mm.revert();
    },
    { scope: sectionRef, dependencies: [steps.length] }
  );

  return (
    <section
      ref={sectionRef}
      className="py-20 sm:py-24 lg:py-0 border-b border-gray-200 dark:border-white/10 bg-primary dark:bg-secondary"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Desktop GSAP Pinned Stacking Stage */}
        <div className="hidden lg:grid lg:grid-cols-12 gap-12 items-center lg:h-[calc(100vh-88px)] lg:min-h-[540px] lg:max-h-[760px]">
          {/* Left: Heading + Progress Rail + Step List */}
          <div className="lg:col-span-5 space-y-6">
            <div className="space-y-4">
              <h2 className="text-3xl xl:text-4xl font-bold font-outfit tracking-[-0.02em] leading-[1.12] text-secondary dark:text-white text-balance">
                {title}
              </h2>
              <p className="text-base text-labelGray dark:text-gray-300 leading-[1.65]">
                {intro}
              </p>
            </div>

            <div className="space-y-2.5 pt-2">
              <div className="flex items-center justify-between text-xs font-mono tabular-nums text-labelGray dark:text-gray-300">
                <span>
                  Step {activeIndex + 1} of {steps.length}
                </span>
                <span>{isPinnedMode ? "Scroll to advance" : "Overview"}</span>
              </div>
              <div className="h-1.5 w-full rounded-full bg-gray-200 dark:bg-white/15 overflow-hidden">
                <div
                  ref={progressBarRef}
                  className="h-full w-full rounded-full bg-tertiary origin-left"
                  style={{ transform: `scaleX(${1 / Math.max(1, steps.length)})` }}
                />
              </div>
            </div>

            <ol className="divide-y divide-gray-200 dark:divide-white/10 border-t border-b border-gray-200 dark:border-white/10">
              {steps.map((step, idx) => {
                const isActive = idx === activeIndex;
                const isDone = idx < activeIndex;
                const stepButton = (
                  <button
                    type="button"
                    onClick={() => handleStepClick(idx)}
                    aria-current={isActive ? "step" : undefined}
                    className={`w-full min-h-[44px] py-2 px-1 flex items-center gap-3 text-left text-sm transition-colors rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-tertiary ${
                      isActive
                        ? "text-secondary dark:text-white font-semibold"
                        : isDone
                        ? "text-emerald-800 dark:text-tertiary"
                        : "text-labelGray dark:text-gray-400 hover:text-secondary dark:hover:text-white"
                    }`}
                  >
                    <span
                      className={`w-5 h-5 rounded-full font-mono text-[11px] font-bold flex items-center justify-center shrink-0 tabular-nums transition-colors ${
                        isActive
                          ? "bg-tertiary text-secondary"
                          : isDone
                          ? "bg-tertiary/20 text-emerald-800 dark:text-tertiary"
                          : "bg-gray-200 dark:bg-white/10 text-labelGray dark:text-gray-300"
                      }`}
                    >
                      {idx + 1}
                    </span>
                    <span className="font-outfit truncate">{step.title}</span>
                  </button>
                );

                return (
                  <li key={step.title}>
                    {magneticSteps ? (
                      <MagneticWrap className="w-full" strength={0.08} maxPx={4}>
                        {stepButton}
                      </MagneticWrap>
                    ) : (
                      stepButton
                    )}
                  </li>
                );
              })}
            </ol>
          </div>

          {/* Right: Stacked Card Stage */}
          <div className="lg:col-span-7 relative h-[420px] xl:h-[440px] flex items-center justify-center overflow-hidden pt-12 pb-4 px-2">
            <div className="relative w-full h-[340px] xl:h-[360px]">
              {steps.map((step, idx) => (
                <article
                  key={step.title}
                  className="gsap-roadmap-card absolute inset-0 rounded-2xl bg-white dark:bg-secondary border border-gray-200 dark:border-white/15 shadow-xl shadow-secondary/10 dark:shadow-black/45 p-7 xl:p-9 flex flex-col justify-between overflow-y-auto will-change-transform"
                >
                  <div className="flex items-center justify-between gap-4 border-b border-gray-200 dark:border-white/10 pb-4">
                    <span className="font-mono font-bold text-xs px-3 py-1 rounded bg-secondary text-white dark:bg-tertiary dark:text-secondary tabular-nums">
                      Step {idx + 1} / {steps.length}
                    </span>
                    <span className="font-mono text-xs text-labelGray dark:text-gray-400 tabular-nums">
                      {idx === 0
                        ? "Phase 1 Start"
                        : idx === steps.length - 1
                        ? "Continuous"
                        : "Execution"}
                    </span>
                  </div>

                  <div className="space-y-3 my-auto pt-4">
                    <h3 className="text-2xl xl:text-3xl font-bold font-outfit text-secondary dark:text-white leading-snug">
                      {step.title}
                    </h3>
                    <p className="text-base text-labelGray dark:text-gray-300 leading-[1.7] max-w-[60ch]">
                      {step.body}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>

        {/* Mobile / Tablet / Reduced-Motion Fallback: Clean Vertical Timeline */}
        <div className="lg:hidden max-w-5xl mx-auto space-y-10">
          <div className="space-y-4">
            <h2 className="text-3xl sm:text-4xl font-bold font-outfit tracking-[-0.02em] leading-[1.12] text-secondary dark:text-white text-balance">
              {title}
            </h2>
            <p className="text-base sm:text-lg text-labelGray dark:text-gray-300 leading-[1.7]">
              {intro}
            </p>
          </div>

          <ol className="gsap-mobile-roadmap-list relative border-l border-gray-300 dark:border-white/20 pl-8 space-y-8">
            {steps.map((step, idx) => (
              <li key={step.title} className="gsap-mobile-roadmap-step relative min-h-[44px]">
                <span
                  aria-hidden="true"
                  className="absolute -left-[calc(2rem+13px)] top-0.5 w-6 h-6 rounded-full bg-secondary text-white dark:bg-tertiary dark:text-secondary font-mono font-bold text-xs flex items-center justify-center tabular-nums"
                >
                  {idx + 1}
                </span>
                <h3 className="text-xl font-bold font-outfit text-secondary dark:text-white leading-snug">
                  {step.title}
                </h3>
                <p className="text-base text-labelGray dark:text-gray-300 leading-[1.65] mt-1.5">
                  {step.body}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
