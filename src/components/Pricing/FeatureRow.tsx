import { FaCheckCircle, FaTimesCircle } from "react-icons/fa";

type FeatureRowProps = {
  title: string;
  free: string | boolean;
  basic: string | boolean;
  premium: string | boolean;
  platinum: string | boolean;
};

const renderValue = (value: string | boolean) => {
  if (value === true)
    return <FaCheckCircle className="text-green-500 mx-auto" />;

  if (value === false)
    return <FaTimesCircle className="text-red-500 mx-auto" />;

  return <span>{value}</span>;
};

const FeatureRow = ({
  title,
  free,
  basic,
  premium,
  platinum,
}: FeatureRowProps) => {
  return (
    <tr className="border-b">

      <td className="py-4 px-5 font-medium">
        {title}
      </td>

      <td className="text-center">{renderValue(free)}</td>

      <td className="text-center">{renderValue(basic)}</td>

      <td className="text-center">{renderValue(premium)}</td>

      <td className="text-center">{renderValue(platinum)}</td>

    </tr>
  );
};

export default FeatureRow;