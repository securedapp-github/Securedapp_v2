import React from "react";
import BankingBaseSatellitePage from "../../pageComponents/service/PQCSatellite/BankingBaseSatellitePage";
import FintechEdgeCheckerWidget from "../../pageComponents/service/PQCSatellite/widgets/FintechEdgeCheckerWidget";
import { fintechConfig } from "../../pageComponents/service/PQCSatellite/data/fintech";

export default function PQCFintechRoute() {
  return (
    <BankingBaseSatellitePage
      config={fintechConfig}
      hiddenCryptoSlideMode="horizontal-pin"
      roadmapSlideMode="terminal-deck"
      editionMeta="EDITION: QRA-S / RBI Q-SAFE 12.3.3"
      horizonMeta="PROTOCOL: X25519MLKEM768"
      extraHeroStrip={
        <div className="flex flex-wrap items-center justify-between gap-4 py-3 px-4 rounded-lg bg-secondary text-white border border-gray-200 dark:border-white/10 font-mono text-xs">
          <div className="flex flex-wrap items-center gap-3">
            <span className="px-2 py-0.5 rounded bg-tertiary/20 text-tertiary font-semibold">
              EDGE TLS CONSOLE
            </span>
            <span className="text-gray-300">
              Test your API gateway for X25519MLKEM768 &amp; silent classical fallback
            </span>
          </div>
          <a
            href="#interactive-tool"
            className="text-tertiary hover:underline font-semibold shrink-0"
          >
            Jump to Edge TLS Checker →
          </a>
        </div>
      }
      renderInteractiveWidget={({ openConsultation }) => (
        <FintechEdgeCheckerWidget onBook={openConsultation} />
      )}
    />
  );
}
