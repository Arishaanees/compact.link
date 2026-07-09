import {
  FaBolt,
  FaShieldAlt,
  FaMobileAlt,
  FaChartPie,
} from "react-icons/fa";

const features = [
  {
    icon: <FaBolt />,
    title: "Fast Creation",
    desc: "Generate beautiful QR Codes in seconds.",
  },
  {
    icon: <FaShieldAlt />,
    title: "Secure",
    desc: "Reliable cloud infrastructure with SSL.",
  },
  {
    icon: <FaMobileAlt />,
    title: "Mobile Friendly",
    desc: "Works perfectly on every device.",
  },
  {
    icon: <FaChartPie />,
    title: "Detailed Analytics",
    desc: "Track scans and customer engagement.",
  },
];

const WhyQr = () => {
  return (
    <section className="py-28 bg-white">
      <div className="max-w-7xl mx-auto px-6">

        <div className="text-center">

          <span className="uppercase tracking-widest text-sky-500 font-semibold">
            Why Compact.Link
          </span>

          <h2 className="text-5xl font-bold mt-4">
            Everything you need
          </h2>

        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mt-16">

          {features.map((item) => (

            <div
              key={item.title}
              className="bg-gray-50 rounded-2xl p-8 text-center hover:shadow-xl transition"
            >
              <div className="w-16 h-16 rounded-full bg-sky-100 text-sky-500 flex items-center justify-center text-3xl mx-auto">
                {item.icon}
              </div>

              <h3 className="font-bold text-xl mt-6">
                {item.title}
              </h3>

              <p className="text-gray-500 mt-4">
                {item.desc}
              </p>

            </div>

          ))}

        </div>

      </div>
    </section>
  );
};

export default WhyQr;