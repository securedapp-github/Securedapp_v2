import React from "react";
import BankingBaseSatellitePage from "../../pageComponents/service/PQCSatellite/BankingBaseSatellitePage";
import TelecomReadinessWidget from "../../pageComponents/service/PQCSatellite/widgets/TelecomReadinessWidget";
import { telecomConfig } from "../../pageComponents/service/PQCSatellite/data/telecom";

export default function PQCTelecomRoute() {
  return (
    <BankingBaseSatellitePage
      config={telecomConfig}
      hiddenCryptoSlideMode="rows"
      roadmapSlideMode="sticky-binder"
      binderTitle="CTSO & Standards Binder"
      binderSummary="Separates operator-controlled remediations from 3GPP, GSMA, and vendor-release dependencies under Telecom Cyber Security Rules governance."
      binderPoints={[
        "Fix Now: Portals · VPN · O&M · PKI",
        "Standards: SUCI · SEPP · eSIM (3GPP / GSMA)",
        "Refresh: Legacy RAN · CPE · 10+ yr IoT SIMs",
      ]}
      editionMeta="EDITION: QRA-S / DST CII 2029"
      horizonMeta="HORIZON: DEC 2027 – DEC 2029"
      renderInteractiveWidget={({ openConsultation, openChecklist }) => (
        <TelecomReadinessWidget
          onBook={openConsultation}
          onDownload={openChecklist}
        />
      )}
    />
  );
}
