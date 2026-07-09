type FeatureCardProps = {
  title: string;
  description: string;
  features: string[];
};

const FeatureCard = ({
  title,
  description,
  features,
}: FeatureCardProps) => {
  return (
    <div className="bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden hover:-translate-y-2 duration-300">

      {/* Top Image */}

      <div className="h-36 bg-sky-500 flex items-center justify-center">
        <div className="bg-white rounded-xl px-6 py-3 shadow">
          <h3 className="font-bold text-sky-500">{title}</h3>
        </div>
      </div>

      {/* Body */}

      <div className="p-6">

        <h2 className="text-xl font-bold mb-3">
          {title}
        </h2>

        <p className="text-gray-500 leading-7 text-sm">
          {description}
        </p>

        <div className="mt-6">

          <h4 className="font-semibold mb-3">
            Popular Features
          </h4>

          <ul className="space-y-2">

            {features.map((item) => (
              <li
                key={item}
                className="flex items-center gap-2 text-gray-600 text-sm"
              >
                <span className="w-2 h-2 rounded-full bg-sky-500"></span>

                {item}
              </li>
            ))}

          </ul>

        </div>

        <button className="w-full mt-8 bg-sky-500 hover:bg-sky-600 text-white rounded-lg py-3 font-semibold">
          Get Started Free
        </button>

        <button className="w-full mt-3 border border-sky-500 text-sky-500 rounded-lg py-3 font-semibold">
          Learn More
        </button>

      </div>

    </div>
  );
};

export default FeatureCard;