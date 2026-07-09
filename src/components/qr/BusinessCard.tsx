import { ReactNode } from "react";

type BusinessCardProps = {
  icon: ReactNode;
  title: string;
  description: string;
};

const BusinessCard = ({
  icon,
  title,
  description,
}: BusinessCardProps) => {
  return (
    <div className="bg-white rounded-2xl shadow-lg p-8 hover:-translate-y-2 transition duration-300">

      <div className="w-16 h-16 rounded-xl bg-sky-100 flex items-center justify-center text-sky-500 text-3xl">
        {icon}
      </div>

      <h3 className="text-2xl font-bold mt-6">
        {title}
      </h3>

      <p className="text-gray-500 mt-4 leading-7">
        {description}
      </p>

    </div>
  );
};

export default BusinessCard;