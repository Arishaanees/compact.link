import { ReactNode } from "react";

interface Props {
  icon: ReactNode;
  title: string;
  description: string;
}

const FeatureCard = ({ icon, title, description }: Props) => {
  return (
    <div className="bg-white shadow rounded-lg p-8 text-center hover:shadow-lg duration-300">

      <div className="text-5xl text-blue-600 mb-5 flex justify-center">
        {icon}
      </div>

      <h3 className="text-2xl font-bold mb-3">
        {title}
      </h3>

      <p className="text-gray-600">
        {description}
      </p>

    </div>
  );
};

export default FeatureCard;