"use client";

import React, { useMemo, useState } from "react";
import { ArrowRight, Download } from "lucide-react";

const LAYERS = [
  { id: "ran", label: "RAN", baseFixNow: 15, baseStandards: 40, baseRefresh: 45 },
  { id: "transport", label: "Transport", baseFixNow: 55, baseStandards: 15, baseRefresh: 30 },
  { id: "core", label: "Core", baseFixNow: 30, baseStandards: 45, baseRefresh: 25 },
  { id: "roaming", label: "Roaming", baseFixNow: 25, baseStandards: 60, baseRefresh: 15 },
  { id: "it", label: "IT", baseFixNow: 78, baseStandards: 10, baseRefresh: 12 },
  { id: "enterprise", label: "Enterprise services", baseFixNow: 72, baseStandards: 12, baseRefresh: 16 },
  { id: "sim", label: "SIM and eSIM", baseFixNow: 10, baseStandards: 45, baseRefresh: 45 },
];

export default function TelecomReadinessWidget({ onBook, onDownload }) {
  const [selected, setSelected] = useState({
    ran: true,
    transport: true,
    core: true,
    roaming: true,
    it: true,
    enterprise: true,
    sim: true,
  });
  const [coreVendorReadiness, setCoreVendorReadiness] = useState(40);
  const [transportVendorReadiness, setTransportVendorReadiness] = useState(60);
  const [roamingPartners, setRoamingPartners] = useState(120);
  const [highlighted, setHighlighted] = useState(false);

  const toggleLayer = (id) => {
    setSelected((prev) => {
      const next = { ...prev, [id]: !prev[id] };
      const anyChecked = Object.values(next).some(Boolean);
      return anyChecked ? next : prev;
    });
  };

  const buckets = useMemo(() => {
    const active = LAYERS.filter((l) => selected[l.id]);
    let fixNowSum = 0;
    let standardsSum = 0;
    let refreshSum = 0;

    const coreFactor = (coreVendorReadiness - 50) * 0.3;
    const transportFactor = (transportVendorReadiness - 50) * 0.35;
    const roamingPenalty = Math.min(18, Math.round(roamingPartners / 25));

    active.forEach((layer) => {
      let fn = layer.baseFixNow;
      let st = layer.baseStandards;
      let rf = layer.baseRefresh;

      if (layer.id === "core" || layer.id === "ran") {
        fn = Math.max(5, Math.min(85, fn + coreFactor));
        rf = Math.max(5, rf - coreFactor * 0.6);
      }
      if (layer.id === "transport" || layer.id === "enterprise") {
        fn = Math.max(10, Math.min(90, fn + transportFactor));
        rf = Math.max(5, rf - transportFactor * 0.5);
      }
      if (layer.id === "roaming") {
        fn = Math.max(5, fn - roamingPenalty * 0.5);
        st = Math.min(85, st + roamingPenalty * 0.5);
      }

      const sum = fn + st + rf;
      fixNowSum += (fn / sum) * 100;
      standardsSum += (st / sum) * 100;
      refreshSum += (rf / sum) * 100;
    });

    const count = active.length || 1;
    const fixNow = Math.round(fixNowSum / count);
    const standards = Math.round(standardsSum / count);
    const refresh = Math.max(0, 100 - fixNow - standards);

    return { fixNow, standards, refresh, count };
  }, [selected, coreVendorReadiness, transportVendorReadiness, roamingPartners]);

  const handleSeeSplit = () => {
    setHighlighted(true);
    window.setTimeout(() => setHighlighted(false), 600);
  };

  return (
    <div className="bg-white dark:bg-secondary border border-gray-200 dark:border-white/15 rounded-2xl shadow-xl shadow-secondary/10 overflow-hidden">
      <div className="grid lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-gray-200 dark:divide-white/10">
        {/* Controls */}
        <div className="lg:col-span-7 p-5 sm:p-8 space-y-6">
          <div className="space-y-3">
            <div className="font-outfit font-bold text-base text-secondary dark:text-white">
              Select network layers in scope
            </div>
            <div className="flex flex-wrap gap-2">
              {LAYERS.map((layer) => {
                const isOn = selected[layer.id];
                return (
                  <button
                    key={layer.id}
                    type="button"
                    aria-pressed={isOn}
                    onClick={() => toggleLayer(layer.id)}
                    className={`min-h-[44px] px-3.5 py-2 rounded-lg text-xs sm:text-sm font-poppins font-semibold border transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-tertiary ${
                      isOn
                        ? "bg-tertiary text-secondary border-tertiary"
                        : "bg-white dark:bg-white/[0.04] text-labelGray dark:text-gray-300 border-gray-300 dark:border-white/15 hover:border-tertiary/50"
                    }`}
                  >
                    {layer.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="space-y-5 pt-2 border-t border-gray-200 dark:border-white/10">
            <div className="space-y-2">
              <div className="flex items-center justify-between gap-3">
                <label
                  htmlFor="telecom-core-vendor"
                  className="text-sm font-outfit font-semibold text-secondary dark:text-white"
                >
                  Core &amp; RAN vendor PQC readiness
                </label>
                <span className="font-mono font-bold text-sm tabular-nums text-emerald-800 dark:text-tertiary">
                  {coreVendorReadiness}%
                </span>
              </div>
              <input
                id="telecom-core-vendor"
                type="range"
                min="0"
                max="100"
                step="5"
                value={coreVendorReadiness}
                onChange={(e) => setCoreVendorReadiness(Number(e.target.value))}
                className="w-full min-h-[44px] accent-tertiary cursor-pointer"
              />
            </div>

            <div className="space-y-2">
              <div className="flex items-center justify-between gap-3">
                <label
                  htmlFor="telecom-transport-vendor"
                  className="text-sm font-outfit font-semibold text-secondary dark:text-white"
                >
                  Transport &amp; gateway vendor readiness
                </label>
                <span className="font-mono font-bold text-sm tabular-nums text-emerald-800 dark:text-tertiary">
                  {transportVendorReadiness}%
                </span>
              </div>
              <input
                id="telecom-transport-vendor"
                type="range"
                min="0"
                max="100"
                step="5"
                value={transportVendorReadiness}
                onChange={(e) => setTransportVendorReadiness(Number(e.target.value))}
                className="w-full min-h-[44px] accent-tertiary cursor-pointer"
              />
            </div>

            <div className="space-y-2">
              <div className="flex items-center justify-between gap-3">
                <label
                  htmlFor="telecom-roaming-count"
                  className="text-sm font-outfit font-semibold text-secondary dark:text-white"
                >
                  Active roaming partners
                </label>
                <span className="font-mono font-bold text-sm tabular-nums text-emerald-800 dark:text-tertiary">
                  {roamingPartners}
                </span>
              </div>
              <input
                id="telecom-roaming-count"
                type="range"
                min="0"
                max="400"
                step="10"
                value={roamingPartners}
                onChange={(e) => setRoamingPartners(Number(e.target.value))}
                className="w-full min-h-[44px] accent-tertiary cursor-pointer"
              />
            </div>
          </div>
        </div>

        {/* Three-Bucket Output */}
        <div
          className={`lg:col-span-5 p-5 sm:p-8 flex flex-col justify-between gap-6 transition-colors ${
            highlighted ? "bg-tertiary/[0.06]" : "bg-gray-50/50 dark:bg-secondary/40"
          }`}
        >
          <div className="space-y-5">
            <div className="text-xs font-poppins font-medium text-labelGray dark:text-gray-300">
              Indicative estate split ({buckets.count} {buckets.count === 1 ? "layer" : "layers"})
            </div>

            {/* Stacked 3-bucket bar */}
            <div
              className="flex h-3.5 w-full rounded-full overflow-hidden bg-gray-200 dark:bg-white/10"
              role="img"
              aria-label={`Fix now ${buckets.fixNow} percent, wait for standards ${buckets.standards} percent, replace at refresh ${buckets.refresh} percent`}
            >
              <div
                className="bg-tertiary transition-transform duration-300"
                style={{ width: `${buckets.fixNow}%` }}
              />
              <div
                className="bg-amber-500 transition-transform duration-300"
                style={{ width: `${buckets.standards}%` }}
              />
              <div
                className="bg-orange-500 transition-transform duration-300"
                style={{ width: `${buckets.refresh}%` }}
              />
            </div>

            {/* Individual bucket rows */}
            <div className="space-y-3 divide-y divide-gray-200 dark:divide-white/10">
              {[
                {
                  label: "Fix now",
                  desc: "Portals, enterprise VPN, O&M access, internal PKI, hybrid gateways",
                  pct: buckets.fixNow,
                  swatch: "bg-tertiary",
                  badge: "bg-tertiary/10 text-emerald-800 dark:text-tertiary border-tertiary/30",
                },
                {
                  label: "Wait for standards",
                  desc: "SUCI, 3GPP core specs, GSMA roaming & eSIM hierarchies",
                  pct: buckets.standards,
                  swatch: "bg-amber-500",
                  badge: "bg-amber-500/10 text-amber-800 dark:text-amber-300 border-amber-500/30",
                },
                {
                  label: "Replace at refresh",
                  desc: "Legacy RAN, CPE routers, long-life SIMs without PQC firmware",
                  pct: buckets.refresh,
                  swatch: "bg-orange-500",
                  badge: "bg-orange-500/10 text-orange-700 dark:text-orange-300 border-orange-500/30",
                },
              ].map((item) => (
                <div key={item.label} className="pt-3 first:pt-0 space-y-1">
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-2 font-outfit font-bold text-sm text-secondary dark:text-white">
                      <span className={`w-2.5 h-2.5 rounded-sm shrink-0 ${item.swatch}`} aria-hidden="true" />
                      {item.label}
                    </span>
                    <span className={`font-mono font-bold text-sm tabular-nums px-2 py-0.5 rounded border ${item.badge}`}>
                      {item.pct}%
                    </span>
                  </div>
                  <p className="text-xs font-nunitoSans text-labelGray dark:text-gray-300">
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="flex flex-col gap-2.5 pt-2">
            <button
              type="button"
              onClick={handleSeeSplit}
              className="w-full min-h-[44px] px-4 py-2.5 rounded-xl bg-white/80 dark:bg-white/5 border border-gray-200 dark:border-white/15 text-secondary dark:text-white font-poppins font-semibold text-sm hover:border-tertiary transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-tertiary"
            >
              See My Split
            </button>
            <button
              type="button"
              onClick={() => onDownload?.()}
              className="w-full min-h-[44px] px-4 py-2.5 rounded-xl bg-white/80 dark:bg-white/5 border border-gray-200 dark:border-white/15 text-secondary dark:text-white font-poppins font-semibold text-sm hover:border-tertiary transition-colors inline-flex items-center justify-center gap-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-tertiary"
            >
              <Download className="w-4 h-4 text-emerald-700 dark:text-tertiary shrink-0" aria-hidden="true" />
              <span>Download the Readiness Checklist</span>
            </button>
            <button
              type="button"
              onClick={() =>
                onBook?.(
                  "Telecom Quantum Risk Assessment",
                  `Indicative Network Split (${buckets.count} layers): Fix Now ${buckets.fixNow}%, Wait for Standards ${buckets.standards}%, Replace at Refresh ${buckets.refresh}%. Requesting a full assessment.`
                )
              }
              className="w-full min-h-[44px] px-4 py-2.5 rounded-xl bg-tertiary hover:brightness-110 text-secondary font-poppins font-semibold text-sm transition-colors inline-flex items-center justify-center gap-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-tertiary"
            >
              <span>Book a Full Assessment</span>
              <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
