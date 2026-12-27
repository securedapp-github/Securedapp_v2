"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { SpotlightCard } from "../CursorLiveLayer";

gsap.registerPlugin(ScrollTrigger, useGSAP);

function normalizeRow(row) {
  if (Array.isArray(row)) {
    return {
      title: row[0] ?? "",
      risk: row[1] ?? "",
      fix: row[2] ?? "",
    };
  }
  if (row && typeof row === "object") {
    return {
      title: row.title || row.system || row.label || "",
      risk: row.risk || row.exposure || row.detail || "",
      fix: row.fix || row.action || row.remediation || "",
    };
  }
  return { title: String(row || ""), risk: "", fix: "" };
}

export default function HiddenCryptoSlideDeck({
  mode = "rows",
  title,
  intro,
  rows = [],
  footer,
}) {
  const sectionRef = useRef(null);
  const trackRef = useRef(null);
  const [activeSlide, setActiveSlide] = useState(0);
  const items = rows.map(normalizeRow);

  useEffect(() => {
    const onLoad = () => ScrollTrigger.refresh();
    window.addEventListener("load", onLoad);
    return () => window.removeEventListener("load", onLoad);
  }, []);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      if (mode === "horizontal-pin") {
        mm.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
          const track = trackRef.current;
          if (!track || items.length <= 1) return;
          const totalShift = Math.max(0, track.scrollWidth - track.parentElement.clientWidth);
          if (totalShift <= 0) return;

          const tl = gsap.timeline({
            scrollTrigger: {
              trigger: sectionRef.current,
              pin: true,
              pinSpacing: true,
              anticipatePin: 1,
              start: "top 88px",
              end: () => `+=${totalShift + 240}`,
              scrub: 0.6,
              invalidateOnRefresh: true,
              onUpdate: (self) => {
                const idx = Math.min(
                  items.length - 1,
                  Math.max(0, Math.round(self.progress * (items.length - 1)))
                );
                setActiveSlide(idx);
              },
            },
          });
          tl.to(track, { x: -totalShift, ease: "none" });
        });
      } else {
        mm.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
          const cards = gsap.utils.toArray(".hidden-crypto-card", sectionRef.current);
          if (!cards.length) return;
          gsap.fromTo(
            cards,
            { y: 18, opacity: 0.85 },
            {
              y: 0,
              opacity: 1,
              duration: 0.45,
              stagger: 0.06,
              ease: "power2.out",
              scrollTrigger: {
                trigger: sectionRef.current,
                start: "top 80%",
                once: true,
              },
            }
          );
        });
      }

      mm.add("(max-width: 1023px) and (prefers-reduced-motion: no-preference)", () => {
        const cards = gsap.utils.toArray(".hidden-crypto-card", sectionRef.current);
        if (!cards.length) return;
        gsap.fromTo(
          cards,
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
    { scope: sectionRef, dependencies: [mode, items.length] }
  );

  if (mode === "horizontal-pin") {
    return (
      <section
        ref={sectionRef}
        className="py-16 sm:py-20 lg:py-0 lg:h-[calc(100vh-88px)] lg:min-h-[520px] lg:max-h-[760px] flex flex-col justify-center border-b border-gray-200 dark:border-white/10 overflow-hidden"
      >
        <div className="max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="max-w-3xl space-y-2">
              <h2 className="text-3xl sm:text-4xl font-bold font-outfit tracking-[-0.02em] text-secondary dark:text-white">
                {title}
              </h2>
              <p className="text-base font-nunitoSans text-labelGray dark:text-gray-300 leading-relaxed">
                {intro}
              </p>
            </div>
            <div className="hidden lg:block font-mono text-sm font-bold tabular-nums text-emerald-800 dark:text-tertiary">
              {String(activeSlide + 1).padStart(2, "0")} / {String(items.length).padStart(2, "0")}
            </div>
          </div>

          <div className="overflow-hidden">
            <div
              ref={trackRef}
              className="grid sm:grid-cols-2 lg:flex lg:flex-nowrap gap-5"
            >
              {items.map((item, idx) => (
                <div
                  key={`${item.title}-${idx}`}
                  className="lg:w-[360px] lg:shrink-0 p-6 rounded-lg bg-white dark:bg-secondary border border-gray-200 dark:border-white/10 space-y-3"
                >
                  <span className="font-mono text-xs font-bold tabular-nums text-emerald-800 dark:text-tertiary">
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                  <h3 className="font-outfit font-bold text-lg text-secondary dark:text-white">
                    {item.title}
                  </h3>
                  {item.risk && (
                    <p className="text-sm font-nunitoSans text-labelGray dark:text-gray-300 leading-relaxed">
                      {item.risk}
                    </p>
                  )}
                  {item.fix && (
                    <p className="text-xs font-mono text-emerald-800 dark:text-tertiary pt-2 border-t border-gray-200 dark:border-white/10">
                      {item.fix}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </div>

          {footer && (
            <p className="text-xs font-nunitoSans text-labelGray dark:text-gray-400">{footer}</p>
          )}
        </div>
      </section>
    );
  }

  const gridClass =
    mode === "two-up"
      ? "grid md:grid-cols-2 gap-5"
      : mode === "bento-stagger"
      ? "grid md:grid-cols-2 lg:grid-cols-3 gap-5"
      : "grid md:grid-cols-2 lg:grid-cols-3 gap-5";

  return (
    <section ref={sectionRef} className="py-20 sm:py-24 border-b border-gray-200 dark:border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="max-w-3xl space-y-3">
          <h2 className="text-3xl sm:text-4xl font-bold font-outfit tracking-[-0.02em] text-secondary dark:text-white">
            {title}
          </h2>
          <p className="text-base sm:text-lg font-nunitoSans text-labelGray dark:text-gray-300 leading-relaxed">
            {intro}
          </p>
        </div>

        <div className={gridClass}>
          {items.map((item, idx) => (
            <div
              key={`${item.title}-${idx}`}
              className="hidden-crypto-card p-6 rounded-lg bg-white/80 dark:bg-white/5 border border-gray-200 dark:border-white/10 space-y-2.5"
            >
              <h3 className="font-outfit font-bold text-lg text-secondary dark:text-white">
                {item.title}
              </h3>
              {item.risk && (
                <p className="text-sm font-nunitoSans text-labelGray dark:text-gray-300 leading-relaxed">
                  {item.risk}
                </p>
              )}
              {item.fix && (
                <p className="text-xs font-mono text-emerald-800 dark:text-tertiary pt-2 border-t border-gray-200 dark:border-white/10">
                  {item.fix}
                </p>
              )}
            </div>
          ))}
        </div>

        {footer && (
          <p className="text-xs font-nunitoSans text-labelGray dark:text-gray-400">{footer}</p>
        )}
      </div>
    </section>
  );
}
