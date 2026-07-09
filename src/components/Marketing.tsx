import {
  FaCheckCircle,
} from "react-icons/fa";

const countries = [
  {
    country: "United States",
    flag: "🇺🇸",
  },
  {
    country: "United Kingdom",
    flag: "🇬🇧",
  },
  {
    country: "Pakistan",
    flag: "🇵🇰",
  },
  {
    country: "Germany",
    flag: "🇩🇪",
  },
  {
    country: "UAE",
    flag: "🇦🇪",
  },
];

const Marketing = () => {
  return (
    <section className="py-28 bg-white">

      <div className="container">

        <div className="grid lg:grid-cols-2 gap-20 items-center">

          {/* Left */}

          <div>

            <div className="bg-sky-500 rounded-2xl p-8 shadow-xl">

              <div className="bg-white rounded-xl p-5">

                <h3 className="font-bold text-lg mb-6">
                  Where are most of your users located?
                </h3>

                <div className="space-y-4">

                  {countries.map((item) => (

                    <div
                      key={item.country}
                      className="flex justify-between items-center border-b pb-3"
                    >
                      <span className="flex items-center gap-3">

                        <span className="text-xl">
                          {item.flag}
                        </span>

                        {item.country}

                      </span>

                      <span className="text-sky-500 font-semibold">
                        25%
                      </span>

                    </div>

                  ))}

                </div>

              </div>

            </div>

          </div>

          {/* Right */}

          <div>

            <span className="uppercase tracking-widest text-sky-500 font-bold">
              Analytics
            </span>

            <h2 className="text-5xl font-bold mt-5 leading-tight">
              One link,
              <br />
              unlimited marketing power.
            </h2>

            <p className="mt-8 text-gray-500 leading-8">
              Track every visitor, monitor engagement,
              optimize campaigns and understand your audience
              with detailed real-time analytics.
            </p>

            <div className="space-y-5 mt-10">

              <div className="flex gap-4">

                <FaCheckCircle className="text-sky-500 mt-1" />

                <div>

                  <h4 className="font-bold">
                    Real-time Analytics
                  </h4>

                  <p className="text-gray-500">
                    Live visitor tracking.
                  </p>

                </div>

              </div>

              <div className="flex gap-4">

                <FaCheckCircle className="text-sky-500 mt-1" />

                <div>

                  <h4 className="font-bold">
                    Location Reports
                  </h4>

                  <p className="text-gray-500">
                    Country & city insights.
                  </p>

                </div>

              </div>

              <div className="flex gap-4">

                <FaCheckCircle className="text-sky-500 mt-1" />

                <div>

                  <h4 className="font-bold">
                    Device Tracking
                  </h4>

                  <p className="text-gray-500">
                    Browser & operating system.
                  </p>

                </div>

              </div>

            </div>

            <button className="mt-10 bg-sky-500 hover:bg-sky-600 text-white px-8 py-4 rounded-lg font-semibold">
              Get Started Free
            </button>

          </div>

        </div>

      </div>

    </section>
  );
};

export default Marketing;