import Header from "@/components/Header";
import Hero from "@/components/Hero";
import WhatWeDo from "@/components/WhatWeDo";
import WhatWeBuild from "@/components/WhatWeBuild";
import ChargingInfrastructure from "@/components/ChargingInfrastructure";
import FleetManagement from "@/components/FleetManagement";
import HardwareMeetsSoftware from "@/components/HardwareMeetsSoftware";
import AtScale from "@/components/AtScale";
import CorporateGovernment from "@/components/CorporateGovernment";
import PartnershipCallout from "@/components/PartnershipCallout";
import WhyMaverick from "@/components/WhyMaverick";
import AboutMaverick from "@/components/AboutMaverick";
import SiteFooter from "@/components/SiteFooter";

export default function Home() {
  return (
    <>
      <Header />

      <main>
        <Hero />
        <WhatWeDo />
        <WhatWeBuild />
        <ChargingInfrastructure />
        <FleetManagement />
        <HardwareMeetsSoftware />
        <AtScale />
        <CorporateGovernment />
        <PartnershipCallout />
        <WhyMaverick />
        <AboutMaverick />
      </main>

      <SiteFooter />
    </>
  );
}