import {
  FaStore,
  FaUtensils,
  FaGraduationCap,
  FaBuilding,
} from "react-icons/fa";

import BusinessCard from "./BusinessCard";

const BusinessSection = () => {
  return (
    <section className="py-28 bg-white">

      <div className="max-w-7xl mx-auto px-6">

        <div className="text-center">

          <span className="uppercase tracking-widest text-sky-500 font-semibold">
            Industries
          </span>

          <h2 className="text-5xl font-bold mt-4">
            QR Codes for Every Business
          </h2>

          <p className="text-gray-500 mt-6 max-w-2xl mx-auto">
            Powerful QR solutions for restaurants,
            retail stores, education and enterprises.
          </p>

        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mt-16">

          <BusinessCard
            icon={<FaStore />}
            title="Retail"
            description="Increase sales with smart product QR Codes."
          />

          <BusinessCard
            icon={<FaUtensils />}
            title="Restaurants"
            description="Digital menus and contactless ordering."
          />

          <BusinessCard
            icon={<FaGraduationCap />}
            title="Education"
            description="Share learning resources instantly."
          />

          <BusinessCard
            icon={<FaBuilding />}
            title="Enterprise"
            description="Track campaigns with advanced analytics."
          />

        </div>

      </div>

    </section>
  );
};

export default BusinessSection;