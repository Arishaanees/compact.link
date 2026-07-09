type PricingCardProps = {
  plan: string;
  price: string;
  shortLinks: string;
  clicks: string;
  qrCodes: string;
  bioPages: string;
  popular?: boolean;
};

const PricingCard = ({
  plan,
  price,
  shortLinks,
  clicks,
  qrCodes,
  bioPages,
  popular = false,
}: PricingCardProps) => {
  return (
    <div
      className={`relative rounded-2xl border bg-white p-8 shadow-lg transition hover:-translate-y-2
      ${
        popular
          ? "border-sky-500 ring-2 ring-sky-200"
          : "border-gray-200"
      }`}
    >
      {popular && (
        <span className="absolute -top-4 left-1/2 -translate-x-1/2 bg-sky-500 text-white px-4 py-1 rounded-full text-xs font-semibold">
          Popular
        </span>
      )}

      <div className="text-center">

        <h3 className="text-2xl font-bold">
          {plan}
        </h3>

        <h2 className="text-4xl font-bold text-sky-500 mt-4">
          {price}
        </h2>

      </div>

      <div className="space-y-4 mt-10">

        <div className="flex justify-between">
          <span>Short Links</span>
          <span>{shortLinks}</span>
        </div>

        <div className="flex justify-between">
          <span>Link Clicks</span>
          <span>{clicks}</span>
        </div>

        <div className="flex justify-between">
          <span>QR Codes</span>
          <span>{qrCodes}</span>
        </div>

        <div className="flex justify-between">
          <span>Bio Pages</span>
          <span>{bioPages}</span>
        </div>

      </div>

      <button className="w-full mt-10 bg-sky-500 hover:bg-sky-600 text-white py-3 rounded-xl font-semibold">
        Get Started
      </button>
    </div>
  );
};

export default PricingCard;