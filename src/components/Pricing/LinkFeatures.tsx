import FeatureRow from "./FeatureRow";

const LinkFeatures = () => {
  return (
    <section className="max-w-7xl mx-auto px-6 mt-10">

      <div className="rounded-xl overflow-hidden border">

        <div className="bg-slate-800 text-white px-6 py-4 font-bold text-xl">
          Link Features
        </div>

        <table className="w-full bg-white">
          <tbody>

            <FeatureRow
              title="Short Links"
              free="1"
              basic="10"
              premium="200"
              platinum="∞"
            />

            <FeatureRow
              title="Link Clicks"
              free="20/mo"
              basic="∞"
              premium="∞"
              platinum="∞"
            />

            <FeatureRow
              title="Custom Landing Page"
              free={false}
              basic={false}
              premium={true}
              platinum={true}
            />

            <FeatureRow
              title="CTA Overlay"
              free={false}
              basic={false}
              premium={true}
              platinum={true}
            />

            <FeatureRow
              title="Custom Alias"
              free={false}
              basic={false}
              premium={true}
              platinum={true}
            />

            <FeatureRow
              title="Deep Linking"
              free={false}
              basic={true}
              premium={true}
              platinum={true}
            />

            <FeatureRow
              title="Geo Targeting"
              free={false}
              basic={false}
              premium={true}
              platinum={true}
            />

            <FeatureRow
              title="Device Targeting"
              free={false}
              basic={false}
              premium={true}
              platinum={true}
            />

            <FeatureRow
              title="Language Targeting"
              free={false}
              basic={false}
              premium={true}
              platinum={true}
            />

            <FeatureRow
              title="A/B Testing"
              free={false}
              basic={false}
              premium={true}
              platinum={true}
            />

            <FeatureRow
              title="Expiration"
              free={false}
              basic={false}
              premium={true}
              platinum={true}
            />

            <FeatureRow
              title="Click Limitation"
              free={false}
              basic={false}
              premium={true}
              platinum={true}
            />

            <FeatureRow
              title="Parameters"
              free={false}
              basic={false}
              premium={true}
              platinum={true}
            />

          </tbody>
        </table>

      </div>

    </section>
  );
};

export default LinkFeatures;