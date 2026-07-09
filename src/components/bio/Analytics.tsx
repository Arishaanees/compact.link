import {
  FaChartLine,
  FaMousePointer,
  FaGlobe,
} from "react-icons/fa";

import WorldMap from "./WorldMap";

const Analytics = () => {
  return (
    <section className="py-32 bg-gray-50">

      <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-24 items-center">

        {/* Left */}

        <div>

          <span className="uppercase tracking-widest text-sky-500 font-semibold">

            Analytics

          </span>

          <h2 className="text-5xl lg:text-6xl font-bold mt-4 leading-tight">

            Track every
            <br />
            interaction
            <br />
            with precision.

          </h2>

          <p className="mt-8 text-gray-500 text-lg leading-8">

            Discover where visitors come from,
            what devices they use,
            and which links generate the highest engagement.

          </p>

          <div className="space-y-8 mt-12">

            <div className="flex gap-4">

              <FaChartLine
                className="text-sky-500 text-2xl mt-1"
              />

              <div>

                <h3 className="font-bold text-xl">

                  Real-time Reports

                </h3>

                <p className="text-gray-500 mt-2">

                  Live analytics dashboard.

                </p>

              </div>

            </div>

            <div className="flex gap-4">

              <FaMousePointer
                className="text-sky-500 text-2xl mt-1"
              />

              <div>

                <h3 className="font-bold text-xl">

                  Click Tracking

                </h3>

                <p className="text-gray-500 mt-2">

                  Every click recorded instantly.

                </p>

              </div>

            </div>

            <div className="flex gap-4">

              <FaGlobe
                className="text-sky-500 text-2xl mt-1"
              />

              <div>

                <h3 className="font-bold text-xl">

                  Global Audience

                </h3>

                <p className="text-gray-500 mt-2">

                  Track visitors from around the world.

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

export default Analytics;