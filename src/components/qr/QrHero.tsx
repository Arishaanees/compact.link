import {
  FaQrcode,
  FaChartLine,
  FaPalette,
  FaMagic,
} from "react-icons/fa";

import FeatureCard from "./FeatureCard";

const QrHero = () => {
  return (
    <section className="bg-[#fafcff] py-24 overflow-hidden">

      <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-20 items-center">

        {/* Left */}

        <div>

          <h1 className="text-6xl font-bold leading-tight text-slate-900">

            Intelligent
            <br />
            QR Code
            <br />
            Generator

          </h1>

          <p className="mt-8 text-gray-500 leading-8 text-lg">

            Transform your marketing campaigns with
            dynamic, trackable QR codes that bridge
            offline and online worlds.

          </p>

          <div className="flex gap-5 mt-10">

            <button className="bg-sky-500 text-white px-8 py-4 rounded-lg font-semibold">

              Get Started

            </button>

            <button className="font-semibold">

              Contact Sales

            </button>

          </div>

        </div>

        {/* Right */}

        <div className="relative h-[450px]">

          <div className="absolute left-20 top-0">
            <FeatureCard
              title="Dynamic QR Codes"
              icon={<FaQrcode />}
              blue
            />
          </div>

          <div className="absolute right-0 top-16">
            <FeatureCard
              title="Real-time Analytics"
              icon={<FaChartLine />}
            />
          </div>

          <div className="absolute left-10 bottom-16">
            <FeatureCard
              title="Branded Colors"
              icon={<FaPalette />}
            />
          </div>

          <div className="absolute right-0 bottom-0">
            <FeatureCard
              title="Custom Frames & Logos"
              icon={<FaMagic />}
              blue
            />
          </div>

        </div>

      </div>

    </section>
  );
};

export default QrHero;