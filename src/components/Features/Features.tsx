import {
  FaThumbsUp,
  FaLink,
  FaLock,
  FaChartBar,
  FaServer,
  FaMobileAlt,
} from "react-icons/fa";

import FeatureCard from "./FeatureCard";

const Features = () => {
  return (
    <section className="max-w-6xl mx-auto py-16">

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">

        <FeatureCard
          icon={<FaThumbsUp />}
          title="Easy"
          description="ShortURL is easy and fast."
        />

        <FeatureCard
          icon={<FaLink />}
          title="Shortened"
          description="Use any link no matter what size."
        />

        <FeatureCard
          icon={<FaLock />}
          title="Secure"
          description="All links are encrypted with HTTPS."
        />

        <FeatureCard
          icon={<FaChartBar />}
          title="Statistics"
          description="Track your shortened URLs."
        />

        <FeatureCard
          icon={<FaServer />}
          title="Reliable"
          description="99.9% uptime and high performance."
        />

        <FeatureCard
          icon={<FaMobileAlt />}
          title="Devices"
          description="Compatible with smartphones and desktops."
        />

      </div>

    </section>
  );
};

export default Features;