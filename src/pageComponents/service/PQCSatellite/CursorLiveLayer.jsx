"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

function canUseFinePointerMotion() {
  if (typeof window === "undefined") return false;
  return (
    window.matchMedia("(hover: hover) and (pointer: fine)").matches &&
    window.matchMedia("(prefers-reduced-motion: no-preference)").matches
  );
}

function prefersNoReducedMotion() {
  if (typeof window === "undefined") return false;
  return window.matchMedia("(prefers-reduced-motion: no-preference)").matches;
}

/**
 * Soft, mellow ambient emerald glow trailing behind the normal system cursor
 * on desktop fine-pointer, or a gentle tap-bloom glow on touch devices
 * (respecting prefers-reduced-motion). No dot or reticle border.
 */
export function CursorFollowerRing() {
  const glowRef = useRef(null);
  const [mode, setMode] = useState("off"); // "off" | "fine" | "touch"

  useEffect(() => {
    if (!prefersNoReducedMotion()) return undefined;
    setMode(canUseFinePointerMotion() ? "fine" : "touch");
    return undefined;
  }, []);

  useEffect(() => {
    if (mode === "off" || !glowRef.current) return undefined;

    const glow = glowRef.current;

    if (mode === "fine") {
      let visible = false;
      let isInteractive = false;

      const moveX = gsap.quickTo(glow, "x", { duration: 0.42, ease: "power3.out" });
      const moveY = gsap.quickTo(glow, "y", { duration: 0.42, ease: "power3.out" });

      const setInteractiveState = (active) => {
        if (isInteractive === active) return;
        isInteractive = active;
        gsap.to(glow, {
          scale: active ? 1.35 : 1,
          opacity: active ? 0.92 : 0.65,
          duration: 0.35,
          ease: "power2.out",
          overwrite: "auto",
        });
      };

      const handleMove = (e) => {
        if (!visible) {
          visible = true;
          gsap.set(glow, { x: e.clientX, y: e.clientY });
          gsap.to(glow, { opacity: 0.65, duration: 0.35, ease: "power2.out" });
        }
        moveX(e.clientX);
        moveY(e.clientY);

        const target = e.target;
        const interactive = Boolean(
          target &&
            target.closest &&
            target.closest('a, button, input, select, textarea, [role="button"], [data-cursor-active]')
        );
        setInteractiveState(interactive);
      };

      const handleLeaveWindow = () => {
        visible = false;
        gsap.to(glow, { opacity: 0, duration: 0.35, ease: "power2.out" });
      };

      const handleDown = () => {
        gsap.to(glow, { scale: isInteractive ? 1.15 : 0.88, duration: 0.16, ease: "power2.out" });
      };

      const handleUp = () => {
        gsap.to(glow, { scale: isInteractive ? 1.35 : 1, duration: 0.28, ease: "power2.out" });
      };

      window.addEventListener("pointermove", handleMove, { passive: true });
      document.addEventListener("mouseleave", handleLeaveWindow);
      window.addEventListener("pointerdown", handleDown, { passive: true });
      window.addEventListener("pointerup", handleUp, { passive: true });

      return () => {
        window.removeEventListener("pointermove", handleMove);
        document.removeEventListener("mouseleave", handleLeaveWindow);
        window.removeEventListener("pointerdown", handleDown);
        window.removeEventListener("pointerup", handleUp);
        gsap.killTweensOf(glow);
      };
    }

    // Touch-device tap-bloom glow
    let fadeTimer = null;
    const moveX = gsap.quickTo(glow, "x", { duration: 0.24, ease: "power2.out" });
    const moveY = gsap.quickTo(glow, "y", { duration: 0.24, ease: "power2.out" });

    const scheduleFade = () => {
      if (fadeTimer) clearTimeout(fadeTimer);
      fadeTimer = setTimeout(() => {
        gsap.to(glow, {
          opacity: 0,
          scale: 0.9,
          duration: 0.65,
          ease: "power2.out",
          overwrite: "auto",
        });
      }, 80);
    };

    const onTouchStart = (e) => {
      const touch = e.touches && e.touches[0];
      if (!touch) return;
      if (fadeTimer) clearTimeout(fadeTimer);
      gsap.set(glow, { x: touch.clientX, y: touch.clientY, scale: 0.85 });
      gsap.to(glow, {
        opacity: 0.78,
        scale: 1.1,
        duration: 0.22,
        ease: "power2.out",
        overwrite: "auto",
      });
    };

    const onTouchMove = (e) => {
      const touch = e.touches && e.touches[0];
      if (!touch) return;
      if (fadeTimer) clearTimeout(fadeTimer);
      moveX(touch.clientX);
      moveY(touch.clientY);
    };

    const onTouchEnd = () => {
      scheduleFade();
    };

    window.addEventListener("touchstart", onTouchStart, { passive: true });
    window.addEventListener("touchmove", onTouchMove, { passive: true });
    window.addEventListener("touchend", onTouchEnd, { passive: true });
    window.addEventListener("touchcancel", onTouchEnd, { passive: true });

    return () => {
      if (fadeTimer) clearTimeout(fadeTimer);
      window.removeEventListener("touchstart", onTouchStart);
      window.removeEventListener("touchmove", onTouchMove);
      window.removeEventListener("touchend", onTouchEnd);
      window.removeEventListener("touchcancel", onTouchEnd);
      gsap.killTweensOf(glow);
    };
  }, [mode]);

  if (mode === "off") return null;

  return (
    <div
      ref={glowRef}
      aria-hidden="true"
      className="pointer-events-none fixed top-0 left-0 z-[95] -ml-16 -mt-16 w-32 h-32 rounded-full bg-tertiary/15 dark:bg-tertiary/20 blur-2xl opacity-0 will-change-transform"
    />
  );
}

/**
 * Ambient cursor spotlight over grid/navy sections + optional slow living color wash drift.
 * Pure GPU transform/opacity via gsap.quickTo — zero React re-renders on mousemove.
 */
export function AmbientGridSpotlight({
  children,
  className = "",
  livingBand = false,
  darkSurface = false,
}) {
  const containerRef = useRef(null);
  const spotRef = useRef(null);
  const driftARef = useRef(null);
  const driftBRef = useRef(null);

  useEffect(() => {
    const el = containerRef.current;
    const spot = spotRef.current;
    if (!el || !spot) return undefined;

    const prefersNoReduce = window.matchMedia("(prefers-reduced-motion: no-preference)").matches;
    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

    const ctx = gsap.context(() => {
      if (livingBand && prefersNoReduce) {
        if (driftARef.current) {
          gsap.to(driftARef.current, {
            xPercent: 18,
            yPercent: -12,
            scale: 1.12,
            duration: 10,
            repeat: -1,
            yoyo: true,
            ease: "sine.inOut",
          });
        }
        if (driftBRef.current) {
          gsap.to(driftBRef.current, {
            xPercent: -16,
            yPercent: 14,
            scale: 1.15,
            duration: 13,
            repeat: -1,
            yoyo: true,
            ease: "sine.inOut",
          });
        }
      }
    }, containerRef);

    if (!finePointer || !prefersNoReduce) {
      return () => ctx.revert();
    }

    const moveX = gsap.quickTo(spot, "x", { duration: 0.45, ease: "power3.out" });
    const moveY = gsap.quickTo(spot, "y", { duration: 0.45, ease: "power3.out" });

    const onMove = (e) => {
      const rect = el.getBoundingClientRect();
      moveX(e.clientX - rect.left);
      moveY(e.clientY - rect.top);
    };

    const onEnter = (e) => {
      const rect = el.getBoundingClientRect();
      gsap.set(spot, { x: e.clientX - rect.left, y: e.clientY - rect.top });
      gsap.to(spot, { opacity: 1, duration: 0.35, ease: "power2.out" });
    };

    const onLeave = () => {
      gsap.to(spot, { opacity: 0, duration: 0.45, ease: "power2.out" });
    };

    el.addEventListener("pointermove", onMove, { passive: true });
    el.addEventListener("pointerenter", onEnter);
    el.addEventListener("pointerleave", onLeave);

    return () => {
      el.removeEventListener("pointermove", onMove);
      el.removeEventListener("pointerenter", onEnter);
      el.removeEventListener("pointerleave", onLeave);
      ctx.revert();
    };
  }, [livingBand]);

  return (
    <section ref={containerRef} className={`relative overflow-hidden ${className}`}>
      {livingBand && (
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
          <div
            ref={driftARef}
            className="absolute -top-32 -left-24 w-[34rem] h-[34rem] rounded-full bg-tertiary/[0.11] blur-3xl will-change-transform"
          />
          <div
            ref={driftBRef}
            className="absolute -bottom-36 -right-24 w-[30rem] h-[30rem] rounded-full bg-white/[0.06] blur-3xl will-change-transform"
          />
        </div>
      )}

      <div
        ref={spotRef}
        aria-hidden="true"
        className={`pointer-events-none absolute top-0 left-0 -ml-56 -mt-56 w-[28rem] h-[28rem] rounded-full blur-3xl opacity-0 will-change-transform ${
          darkSurface ? "bg-tertiary/[0.18]" : "bg-tertiary/[0.16] dark:bg-tertiary/[0.18]"
        }`}
      />

      <div className="relative z-10">{children}</div>
    </section>
  );
}

/**
 * Cursor-traced spotlight card/cell. Illuminates surface tint and hairline near pointer.
 */
export function SpotlightCard({ children, className = "", as: Tag = "div" }) {
  const cardRef = useRef(null);
  const glowRef = useRef(null);

  useEffect(() => {
    const card = cardRef.current;
    const glow = glowRef.current;
    if (!card || !glow || !prefersNoReducedMotion()) return undefined;

    if (canUseFinePointerMotion()) {
      const xTo = gsap.quickTo(glow, "x", { duration: 0.28, ease: "power2.out" });
      const yTo = gsap.quickTo(glow, "y", { duration: 0.28, ease: "power2.out" });

      const onEnter = (e) => {
        const r = card.getBoundingClientRect();
        gsap.set(glow, { x: e.clientX - r.left, y: e.clientY - r.top });
        gsap.to(glow, { opacity: 1, duration: 0.22, ease: "power2.out" });
      };

      const onMove = (e) => {
        const r = card.getBoundingClientRect();
        xTo(e.clientX - r.left);
        yTo(e.clientY - r.top);
      };

      const onLeave = () => {
        gsap.to(glow, { opacity: 0, duration: 0.3, ease: "power2.out" });
      };

      card.addEventListener("pointerenter", onEnter);
      card.addEventListener("pointermove", onMove, { passive: true });
      card.addEventListener("pointerleave", onLeave);

      return () => {
        card.removeEventListener("pointerenter", onEnter);
        card.removeEventListener("pointermove", onMove);
        card.removeEventListener("pointerleave", onLeave);
        gsap.killTweensOf(glow);
      };
    }

    // Touch feedback: brief radial glow flash at tap point
    const onPointerDown = (e) => {
      if (e.pointerType === "mouse") return;
      const r = card.getBoundingClientRect();
      gsap.set(glow, { x: e.clientX - r.left, y: e.clientY - r.top });
      gsap.to(glow, { opacity: 1, duration: 0.16, ease: "power2.out", overwrite: "auto" });
    };

    const onPointerEnd = (e) => {
      if (e.pointerType === "mouse") return;
      gsap.to(glow, { opacity: 0, duration: 0.4, ease: "power2.out", overwrite: "auto" });
    };

    card.addEventListener("pointerdown", onPointerDown, { passive: true });
    card.addEventListener("pointerup", onPointerEnd, { passive: true });
    card.addEventListener("pointercancel", onPointerEnd, { passive: true });

    return () => {
      card.removeEventListener("pointerdown", onPointerDown);
      card.removeEventListener("pointerup", onPointerEnd);
      card.removeEventListener("pointercancel", onPointerEnd);
      gsap.killTweensOf(glow);
    };
  }, []);

  return (
    <Tag
      ref={cardRef}
      className={`group relative overflow-hidden transition-colors duration-200 hover:border-tertiary/55 dark:hover:border-tertiary/55 active:border-tertiary/55 dark:active:border-tertiary/55 [&>*:not([data-spotlight-glow])]:relative [&>*:not([data-spotlight-glow])]:z-10 ${className}`}
    >
      <div
        ref={glowRef}
        data-spotlight-glow="true"
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-0 z-0 -ml-28 -mt-28 w-56 h-56 rounded-full bg-tertiary/[0.12] dark:bg-tertiary/[0.14] blur-2xl opacity-0 will-change-transform"
      />
      {children}
    </Tag>
  );
}

/**
 * Damped ±3deg 3D tilt + specular light glint for a single focal hero element.
 */
export function TiltSheenFrame({ children, className = "", maxTilt = 3.2 }) {
  const frameRef = useRef(null);
  const sheenRef = useRef(null);

  useEffect(() => {
    const el = frameRef.current;
    const sheen = sheenRef.current;
    if (!el || !sheen || !prefersNoReducedMotion()) return undefined;

    if (canUseFinePointerMotion()) {
      const rX = gsap.quickTo(el, "rotationX", { duration: 0.35, ease: "power2.out" });
      const rY = gsap.quickTo(el, "rotationY", { duration: 0.35, ease: "power2.out" });
      const sX = gsap.quickTo(sheen, "x", { duration: 0.3, ease: "power2.out" });
      const sY = gsap.quickTo(sheen, "y", { duration: 0.3, ease: "power2.out" });

      gsap.set(el, { transformPerspective: 1000, transformStyle: "preserve-3d" });

      const onEnter = (e) => {
        const r = el.getBoundingClientRect();
        gsap.set(sheen, { x: e.clientX - r.left, y: e.clientY - r.top });
        gsap.to(sheen, { opacity: 1, duration: 0.25, ease: "power2.out" });
      };

      const onMove = (e) => {
        const r = el.getBoundingClientRect();
        const px = (e.clientX - r.left) / r.width;
        const py = (e.clientY - r.top) / r.height;
        rY((px - 0.5) * maxTilt * 2);
        rX((0.5 - py) * maxTilt * 2);
        sX(e.clientX - r.left);
        sY(e.clientY - r.top);
      };

      const onLeave = () => {
        rX(0);
        rY(0);
        gsap.to(sheen, { opacity: 0, duration: 0.35, ease: "power2.out" });
      };

      el.addEventListener("pointerenter", onEnter);
      el.addEventListener("pointermove", onMove, { passive: true });
      el.addEventListener("pointerleave", onLeave);

      return () => {
        el.removeEventListener("pointerenter", onEnter);
        el.removeEventListener("pointermove", onMove);
        el.removeEventListener("pointerleave", onLeave);
      };
    }

    // Mobile/touch: subtle ScrollTrigger scrubbed specular sheen sweep
    const ctx = gsap.context(() => {
      gsap.fromTo(
        sheen,
        { xPercent: -60, yPercent: -20, opacity: 0 },
        {
          xPercent: 180,
          yPercent: 40,
          opacity: 0.55,
          ease: "none",
          scrollTrigger: {
            trigger: el,
            start: "top 85%",
            end: "bottom 15%",
            scrub: 0.6,
          },
        }
      );
    }, frameRef);

    return () => ctx.revert();
  }, [maxTilt]);

  return (
    <div ref={frameRef} className={`relative rounded-xl will-change-transform ${className}`}>
      {children}
      <div
        ref={sheenRef}
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-0 -ml-32 -mt-32 w-64 h-64 rounded-full bg-white/30 dark:bg-tertiary/15 blur-2xl opacity-0 will-change-transform"
      />
    </div>
  );
}

/**
 * Clamped magnetic pull wrapper for 1-2 focal CTAs / step jump controls per view.
 * Always resets to (0, 0) on pointerleave.
 */
export function MagneticWrap({ children, className = "", strength = 0.22, maxPx = 7 }) {
  const wrapRef = useRef(null);

  useEffect(() => {
    const el = wrapRef.current;
    if (!el || !canUseFinePointerMotion()) return undefined;

    const xTo = gsap.quickTo(el, "x", { duration: 0.45, ease: "elastic.out(1, 0.4)" });
    const yTo = gsap.quickTo(el, "y", { duration: 0.45, ease: "elastic.out(1, 0.4)" });

    const clamp = (v) => Math.max(-maxPx, Math.min(maxPx, v));

    const onMove = (e) => {
      const r = el.getBoundingClientRect();
      xTo(clamp((e.clientX - r.left - r.width / 2) * strength));
      yTo(clamp((e.clientY - r.top - r.height / 2) * strength));
    };

    const onLeave = () => {
      xTo(0);
      yTo(0);
    };

    el.addEventListener("pointermove", onMove, { passive: true });
    el.addEventListener("pointerleave", onLeave);

    return () => {
      el.removeEventListener("pointermove", onMove);
      el.removeEventListener("pointerleave", onLeave);
    };
  }, [strength, maxPx]);

  return (
    <div
      ref={wrapRef}
      className={`inline-flex will-change-transform active:scale-[0.98] transition-transform duration-150 ${className}`}
    >
      {children}
    </div>
  );
}
