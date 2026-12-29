"use client";

import React, { useEffect, useState } from "react";
import { Activity, KeyRound, MapPin, RefreshCw, ShieldCheck, Lock } from "lucide-react";
import { heroKeyCards } from "./data";

const INITIAL_ENCRYPT_CALLS = 842160;
const INITIAL_DECRYPT_CALLS = 586780;

export default function EncryptionActivityMockup() {
  const [pqcHybridOn, setPqcHybridOn] = useState(true);
  const [calls, setCalls] = useState({
    encrypt: INITIAL_ENCRYPT_CALLS,
    decrypt: INITIAL_DECRYPT_CALLS,
  });

  useEffect(() => {
    if (
      typeof window !== "undefined" &&
      window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return undefined;
    }

    let step = 0;
    const interval = window.setInterval(() => {
      step += 1;
      setCalls((prev) => ({
        encrypt: prev.encrypt + (step % 2 === 0 ? 7 : 11),
        decrypt: prev.decrypt + (step % 3 === 0 ? 5 : 4),
      }));
    }, 1800);

    return () => window.clearInterval(interval);
  }, []);

  const totalCalls = calls.encrypt + calls.decrypt;

  return (
    <div
      className="bg-secondary text-white border border-white/15 rounded-3xl p-6 sm:p-7 shadow-[0_24px_70px_rgba(0,15,36,0.55)] flex flex-col gap-5 relative overflow-hidden"
      aria-label="Encryption Activity dark dashboard preview"
    >
      <div
        aria-hidden="true"
        className={`absolute -top-20 -right-20 w-56 h-56 rounded-full blur-[90px] pointer-events-none transition-colors duration-300 ${
          pqcHybridOn ? "bg-tertiary/20" : "bg-cyan-500/15"
        }`}
      />

      {/* Header */}
      <div className="relative flex items-center justify-between gap-3 border-b border-white/10 pb-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-tertiary/15 border border-tertiary/30 text-tertiary flex items-center justify-center shrink-0">
            <Activity className="w-5 h-5" aria-hidden="true" />
          </div>
          <div>
            <div className="font-outfit font-bold text-sm sm:text-base text-white leading-tight">
              Encryption Activity
            </div>
            <div className="text-[11px] text-gray-400 font-nunitoSans">
              Single API · HSM-Backed Key Vault
            </div>
          </div>
        </div>

        <span className="inline-flex items-center gap-1.5 text-[11px] font-mono font-semibold text-gray-200 bg-white/[0.07] border border-white/15 px-2.5 py-1 rounded-full shrink-0">
          <MapPin className="w-3 h-3 text-tertiary" aria-hidden="true" />
          Keys: Mumbai
        </span>
      </div>

      {/* Live Counter */}
      <div className="relative rounded-2xl bg-black/25 border border-white/10 p-4 space-y-3">
        <div className="flex items-center justify-between gap-2 text-xs font-poppins font-medium text-gray-300">
          <span>Encrypt &amp; decrypt calls</span>
          <span className="font-mono text-[11px] text-tertiary">Live preview</span>
        </div>

        <div className="font-mono font-bold text-3xl sm:text-4xl text-white tracking-tight tabular-nums">
          {totalCalls.toLocaleString("en-IN")}
        </div>

        <div className="grid grid-cols-2 gap-2.5 pt-1">
          <div className="rounded-xl bg-white/[0.04] border border-white/10 px-3 py-2">
            <div className="text-[10px] font-poppins uppercase tracking-wider text-gray-400 flex items-center gap-1">
              <Lock className="w-3 h-3 text-tertiary" aria-hidden="true" />
              Encrypt
            </div>
            <div className="font-mono font-semibold text-sm text-white tabular-nums mt-0.5">
              {calls.encrypt.toLocaleString("en-IN")}
            </div>
          </div>
          <div className="rounded-xl bg-white/[0.04] border border-white/10 px-3 py-2">
            <div className="text-[10px] font-poppins uppercase tracking-wider text-gray-400 flex items-center gap-1">
              <ShieldCheck className="w-3 h-3 text-cyan-400" aria-hidden="true" />
              Decrypt
            </div>
            <div className="font-mono font-semibold text-sm text-white tabular-nums mt-0.5">
              {calls.decrypt.toLocaleString("en-IN")}
            </div>
          </div>
        </div>
      </div>

      {/* Interactive PQC Hybrid Toggle */}
      <div
        className={`relative rounded-2xl p-3.5 border flex items-center justify-between gap-3 transition-colors ${
          pqcHybridOn
            ? "bg-tertiary/10 border-tertiary/40"
            : "bg-white/[0.04] border-white/10"
        }`}
      >
        <div className="min-w-0">
          <div className="font-outfit font-semibold text-xs sm:text-sm text-white">
            PQC Hybrid: {pqcHybridOn ? "On" : "Off"}
          </div>
          <div className="font-mono text-[11px] text-gray-300 truncate mt-0.5">
            {pqcHybridOn
              ? "AES-256-GCM + ML-KEM-768 (FIPS 203)"
              : "AES-256-GCM (Classical Mode)"}
          </div>
        </div>
        <button
          type="button"
          role="switch"
          aria-checked={pqcHybridOn}
          aria-label="Toggle PQC Hybrid mode"
          onClick={() => setPqcHybridOn((prev) => !prev)}
          className={`relative inline-flex h-7 w-12 shrink-0 items-center rounded-full border transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-tertiary focus-visible:ring-offset-2 focus-visible:ring-offset-secondary ${
            pqcHybridOn
              ? "bg-tertiary border-tertiary"
              : "bg-white/15 border-white/25"
          }`}
        >
          <span
            className={`inline-block h-5 w-5 rounded-full bg-secondary shadow transition-transform duration-200 ${
              pqcHybridOn ? "translate-x-6" : "translate-x-1"
            }`}
          />
        </button>
      </div>

      {/* Key Cards */}
      <div className="relative space-y-2.5">
        <div className="text-xs font-poppins font-medium text-gray-300">
          Active key classes
        </div>
        {heroKeyCards.map((card) => {
          const isRotating = card.tone === "rotating";
          return (
            <div
              key={card.name}
              className="rounded-xl bg-white/[0.05] border border-white/10 p-3 flex items-center justify-between gap-3 transition-colors hover:border-tertiary/40"
            >
              <div className="flex items-center gap-2.5 min-w-0">
                <div
                  className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${
                    isRotating
                      ? "bg-amber-500/15 text-amber-300 border border-amber-500/30"
                      : "bg-tertiary/15 text-tertiary border border-tertiary/30"
                  }`}
                >
                  {isRotating ? (
                    <RefreshCw className="w-4 h-4 animate-spin" style={{ animationDuration: "6s" }} aria-hidden="true" />
                  ) : (
                    <KeyRound className="w-4 h-4" aria-hidden="true" />
                  )}
                </div>
                <div className="min-w-0">
                  <div className="font-mono font-semibold text-xs sm:text-sm text-white truncate">
                    {card.name}
                  </div>
                  <div className="text-[11px] text-gray-400 font-nunitoSans truncate">
                    {card.meta}
                  </div>
                </div>
              </div>
              <span
                className={`text-[10px] font-mono font-bold px-2.5 py-1 rounded-full border shrink-0 ${
                  isRotating
                    ? "bg-amber-500/15 text-amber-300 border-amber-500/30"
                    : "bg-tertiary/15 text-tertiary border-tertiary/30"
                }`}
              >
                {card.status}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
