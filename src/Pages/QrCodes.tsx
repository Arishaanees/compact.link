import Navbar from "../components/Navbar";
import QrHero from "../components/qr/QrHero";
import QRSection from "../components/qr/QRSection";
import AnalyticsSection from "../components/qr/AnalyticsSection";
import BusinessSection from "../components/qr/BusinessSection";
import StatsSection from "../components/qr/StatsSection";
import WhyQr from "../components/qr/WhyQr";
import Testimonials from "../components/qr/Testimonials";
import CTA from "../components/qr/CTA";
import Footer from "../components/qr/Footer";

const QrCodes = () => {
  return (
    <>
      <Navbar />
      <QrHero />
      <QRSection />
      <AnalyticsSection />
      <BusinessSection />
      <StatsSection />
      <WhyQr />
      <Testimonials />
      <CTA />
      <Footer />
    </>
  );
};

export default QrCodes;