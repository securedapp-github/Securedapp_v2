import React from "react";
import BankingBaseSatellitePage from "../../pageComponents/service/PQCSatellite/BankingBaseSatellitePage";
import HealthcareLifetimeWidget from "../../pageComponents/service/PQCSatellite/widgets/HealthcareLifetimeWidget";
import { healthcareConfig } from "../../pageComponents/service/PQCSatellite/data/healthcare";

export default function PQCHealthcareRoute() {
  return (
    <BankingBaseSatellitePage
      config={healthcareConfig}
      hiddenCryptoSlideMode="calm-reveal"
      roadmapSlideMode="calm-rail"
      editionMeta="EDITION: QRA-S / CLINICAL PRIVACY"
      horizonMeta="HORIZON: LIFETIME PATIENT DATA"
      renderInteractiveWidget={({ openConsultation }) => (
        <HealthcareLifetimeWidget onBook={openConsultation} />
      )}
    />
  );
}
