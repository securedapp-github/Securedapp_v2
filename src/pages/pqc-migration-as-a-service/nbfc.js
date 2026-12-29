import React from "react";
import BankingBaseSatellitePage from "../../pageComponents/service/PQCSatellite/BankingBaseSatellitePage";
import NbfcForgeryExposureWidget from "../../pageComponents/service/PQCSatellite/widgets/NbfcForgeryExposureWidget";
import { nbfcConfig } from "../../pageComponents/service/PQCSatellite/data/nbfc";

export default function PQCNbfcRoute() {
  return (
    <BankingBaseSatellitePage
      config={nbfcConfig}
      hiddenCryptoSlideMode="two-up"
      roadmapSlideMode="sticky-binder"
      editionMeta="EDITION: QRA-S / NBFC DOSSIER"
      horizonMeta="HORIZON: 2026 – 2033+"
      binderTitle="Signature Integrity & Contract Enforceability"
      binderSummary="Long-tenure loan agreements, eSign deeds, and co-lending APIs require ML-DSA / SLH-DSA protection before quantum computers can derive classical RSA keys."
      binderPoints={[
        "2026 RSA eSign → TNFL Forgery Risk → ML-DSA Protected",
        "7+ year record retention triggers long-life weighting",
        "Category II minimum priority for any forgery exposure",
      ]}
      renderInteractiveWidget={({ openConsultation }) => (
        <NbfcForgeryExposureWidget onBook={openConsultation} />
      )}
    />
  );
}
