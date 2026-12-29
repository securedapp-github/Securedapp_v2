import React from "react";
import BankingBaseSatellitePage from "../../pageComponents/service/PQCSatellite/BankingBaseSatellitePage";
import SaasReadinessWidget from "../../pageComponents/service/PQCSatellite/widgets/SaasReadinessWidget";
import { saasCloudConfig } from "../../pageComponents/service/PQCSatellite/data/saasCloud";

const annexureClauses = [
  "1. Cryptographic Bill of Materials (CBOM) disclosure",
  "2. Named PQC migration owner & governance",
  "3. NIST FIPS 203 / 204 / 205 algorithm roadmap",
  "4. Hybrid TLS / mTLS support & no silent fallback",
  "5. Key management & HSM rotation schedule",
  "6. Long-tenure signature & archive protection",
  "7. Sub-processor & third-party SDK readiness",
  "8. Incident & cryptographic vulnerability SLA",
  "9. Audit evidence & QRA-S questionnaire support",
  "10. Renewal & termination transition assistance",
];

export default function PQCSaasCloudRoute() {
  return (
    <BankingBaseSatellitePage
      config={saasCloudConfig}
      hiddenCryptoSlideMode="bento-stagger"
      roadmapSlideMode="stage-escalator"
      editionMeta="EDITION: QRA-S / VENDOR TRUST CENTER"
      horizonMeta="STAGES: 0 – 4"
      renderInteractiveWidget={({ openConsultation }) => (
        <SaasReadinessWidget onBook={openConsultation} />
      )}
      renderExtraSections={() => (
        <section className="py-16 sm:py-20 border-b border-gray-200 dark:border-white/10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-12 gap-8 items-start">
              <div className="lg:col-span-5 lg:sticky lg:top-28 space-y-3">
                <span className="text-xs font-mono uppercase tracking-[0.14em] text-emerald-800 dark:text-tertiary font-semibold">
                  Annexure B — Procurement Index
                </span>
                <h2 className="text-2xl sm:text-3xl font-bold font-outfit text-secondary dark:text-white">
                  10-Clause Quantum Readiness Index
                </h2>
                <p className="text-sm font-nunitoSans text-labelGray dark:text-gray-300 leading-relaxed">
                  Enterprise buyers in India increasingly attach these 10 clauses to SaaS renewals and RFPs.
                </p>
              </div>
              <div className="lg:col-span-7 grid sm:grid-cols-2 gap-3">
                {annexureClauses.map((clause) => (
                  <div
                    key={clause}
                    className="p-4 rounded-lg bg-white/80 dark:bg-white/5 border border-gray-200 dark:border-white/10 font-nunitoSans text-sm text-secondary dark:text-gray-200"
                  >
                    {clause}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      )}
    />
  );
}
