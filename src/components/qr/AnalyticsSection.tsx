import {
  FaChartLine,
  FaMousePointer,
  FaGlobe,
} from "react-icons/fa";

import WorldMap from "./WorldMap";

const AnalyticsSection = () => {
  return (
    <section className="py-32 bg-gray-50">

      <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-24 items-center">

        {/* Left */}

        <div>

          <span className="uppercase tracking-widest text-sky-500 font-semibold">
            Analytics
          </span>

          <h2 className="text-5xl font-bold leading-tight mt-4">
            Track every
            <br />
            interaction with
            <br />
            precision.
          </h2>

          <p className="mt-8 text-gray-500 leading-8 text-lg">
            Understand where visitors scan your QR Codes,
            which devices they use, and which campaigns
            perform the best.
          </p>

          <div className="space-y-8 mt-12">

            <div className="flex gap-4">

              <FaChartLine className="text-sky-500 text-2xl mt-1" />

              <div>

                <h3 className="font-bold">
                  Real-time Reports
                </h3>

                <p className="text-gray-500">
                  Live dashboard with detailed analytics.
                </p>

              </div>

            </div>

            <div className="flex gap-4">

              <FaMousePointer className="text-sky-500 text-2xl mt-1" />

              <div>

                <h3 className="font-bold">
                  Scan Tracking
                </h3>

                <p className="text-gray-500">
                  Every scan is recorded instantly.
                </p>

              </div>

            </div>

            <div className="flex gap-4">

              <FaGlobe className="text-sky-500 text-2xl mt-1" />

              <div>

                <h3 className="font-bold">
                  Global Audience
                </h3>

                <p className="text-gray-500">
                  View scans from countries around the world.
                </p>

              </div>

            </div>

          </div>

          <button className="mt-12 bg-sky-500 hover:bg-sky-600 text-white px-8 py-4 rounded-xl">
            Learn More
          </button>

        </div>

        {/* Right */}

        <WorldMap />

      </div>

    </section>
  );
};

export default AnalyticsSection;