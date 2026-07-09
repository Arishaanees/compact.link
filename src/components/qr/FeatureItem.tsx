import { FaCheckCircle } from "react-icons/fa";

type Props = {
  title: string;
  description: string;
};

const FeatureItem = ({ title, description }: Props) => {
  return (
    <div className="flex gap-4">

      <FaCheckCircle className="text-sky-500 mt-1" />

      <div>

        <h3 className="font-semibold">
          {title}
        </h3>

        <p className="text-gray-500 text-sm mt-1">
          {description}
        </p>

      </div>

    </div>
  );
};

export default FeatureItem;