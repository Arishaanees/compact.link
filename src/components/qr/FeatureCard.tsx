type FeatureCardProps = {
  title: string;
  icon: React.ReactNode;
  blue?: boolean;
};

const FeatureCard = ({
  title,
  icon,
  blue = false,
}: FeatureCardProps) => {
  return (
    <div
      className={`w-52 h-40 rounded-xl shadow-xl flex flex-col justify-center items-center transition hover:-translate-y-2 duration-300
      ${
        blue
          ? "bg-sky-500 text-white"
          : "bg-white text-slate-800"
      }`}
    >
      <div className="text-3xl mb-4">{icon}</div>

      <h3 className="font-semibold text-center px-4">
        {title}
      </h3>
    </div>
  );
};

export default FeatureCard;