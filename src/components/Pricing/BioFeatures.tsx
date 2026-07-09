import FeatureRow from "./FeatureRow";

const BioFeatures = () => {
  return (
    <section className="max-w-7xl mx-auto px-6 mt-8">

      <div className="rounded-xl overflow-hidden border">

        <div className="bg-slate-800 text-white px-6 py-4 font-bold text-xl">
          Bio Features
        </div>

        <table className="w-full bg-white">

          <tbody>

            <FeatureRow
              title="Bio Pages"
              free="1"
              basic="10"
              premium="30"
              platinum="∞"
            />

            <FeatureRow
              title="Bio Page Widgets"
              free="45 Widgets"
              basic="45 Widgets"
              premium="45 Widgets"
              platinum="45 Widgets"
            />

            <FeatureRow
              title="Custom CSS"
              free={false}
              basic={true}
              premium={true}
              platinum={true}
            />

            <FeatureRow
              title="Custom Favicon"
              free={false}
              basic={true}
              premium={true}
              platinum={true}
            />

            <FeatureRow
              title="Remove Branding"
              free={false}
              basic={true}
              premium={true}
              platinum={true}
            />

          </tbody>

        </table>

      </div>

    </section>
  );
};

export default BioFeatures;