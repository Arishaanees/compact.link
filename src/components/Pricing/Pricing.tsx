import Navbar from "../components/Navbar";
import PricingHero from "../components/pricing/PricingHero";
import CompareHeader from "../components/pricing/CompareHeader";
import BioFeatures from "../components/pricing/BioFeatures";
import QRFeatures from "../components/pricing/QRFeatures";
import LinkFeatures from "../components/pricing/LinkFeatures";
import ManagementFeatures from "../components/pricing/ManagementFeatures";
import CustomPlan from "../components/pricing/CustomPlan";
import FAQ from "../components/pricing/FAQ";
import CTA from "../components/pricing/CTA";
import PricingFooter from "../components/pricing/PricingFooter";

const Pricing = () => {
  return (
    <>
      <Navbar />

      <PricingHero />

      <CompareHeader />

      <BioFeatures />

      <QRFeatures />

      <LinkFeatures />

      <ManagementFeatures />

      <CustomPlan />

      <FAQ />

      <CTA />

      <PricingFooter />
    </>
  );
};

export default Pricing;