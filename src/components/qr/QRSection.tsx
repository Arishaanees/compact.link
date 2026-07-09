import ColorPalette from "./ColorPalette";
import QRPreview from "./QRPreview";
import FeatureItem from "./FeatureItem";

const QRSection = () => {
  return (
    <section className="py-32 bg-white">

      <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-24 items-center">

        {/* Left */}

        <div className="flex gap-6 justify-center">

          <ColorPalette />

          <QRPreview />

        </div>

        {/* Right */}

        <div>

          <h2 className="text-5xl font-bold leading-tight">

            The future of
            <br />
            offline marketing.

          </h2>

          <p className="text-gray-500 mt-8 leading-8">

            Create beautiful QR Codes with your own branding,
            logos, colors and advanced analytics.

          </p>

          <div className="space-y-8 mt-10">

            <FeatureItem
              title="Smart Dynamic QR Codes"
              description="Update destinations anytime without changing the QR code."
            />

            <FeatureItem
              title="Advanced Design Options"
              description="Customize colors, logos and frames."
            />

            <FeatureItem
              title="Professional Templates"
              description="Choose from beautiful ready-made styles."
            />

            <FeatureItem
              title="Branded Color Schemes"
              description="Match your company branding perfectly."
            />

          </div>

          <button className="mt-10 bg-sky-500 text-white px-8 py-4 rounded-xl hover:bg-sky-600">

            Get Started

          </button>

        </div>

      </div>

    </section>
  );
};

export default QRSection;