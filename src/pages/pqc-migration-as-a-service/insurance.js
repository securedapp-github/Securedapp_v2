import React from "react";
import BankingBaseSatellitePage from "../../pageComponents/service/PQCSatellite/BankingBaseSatellitePage";
import InsurancePolicyWidget from "../../pageComponents/service/PQCSatellite/widgets/InsurancePolicyWidget";
import { insuranceConfig } from "../../pageComponents/service/PQCSatellite/data/insurance";

export default function PQCInsuranceRoute() {
  return (
    <BankingBaseSatellitePage
      config={insuranceConfig}
      hiddenCryptoSlideMode="folio-wipe"
      roadmapSlideMode="horizon-rail"
      editionMeta="EDITION: QRA-S / 40-YEAR POLICY HORIZON"
      horizonMeta="HORIZON: 2026 – 2066"
      extraHeroStrip={
        <div className="p-5 rounded-lg bg-white/80 dark:bg-white/5 border border-gray-200 dark:border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-baseline gap-3">
            <span className="font-outfit font-bold text-3xl sm:text-4xl text-secondary dark:text-white tabular-nums">
              40 years
            </span>
            <span className="text-xs font-mono uppercase tracking-wider text-emerald-800 dark:text-tertiary">
              Policy &amp; Annuity Secrecy Window
            </span>
          </div>
          <div className="flex-1 max-w-md flex items-center gap-3 font-mono text-xs tabular-nums text-labelGray dark:text-gray-300">
            <span>2026</span>
            <svg viewBox="0 0 200 8" className="w-full h-2 text-tertiary" aria-hidden="true">
              <line x1="0" y1="4" x2="200" y2="4" stroke="currentColor" strokeWidth="2" />
              <circle cx="4" cy="4" r="3" fill="currentColor" />
              <circle cx="196" cy="4" r="3" fill="currentColor" />
            </svg>
            <span>2066</span>
          </div>
        </div>
      }
      renderInteractiveWidget={({ openConsultation }) => (
        <InsurancePolicyWidget onBook={openConsultation} />
      )}
    />
  );
}
