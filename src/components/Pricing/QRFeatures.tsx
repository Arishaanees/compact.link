import FeatureRow from "./FeatureRow";

const QRFeatures = () => {
  return (
    <section className="max-w-7xl mx-auto px-6 mt-10">

      <div className="rounded-xl overflow-hidden border">

        <div className="bg-slate-800 text-white px-6 py-4 font-bold text-xl">
          QR Features
        </div>

        <table className="w-full bg-white">
          <tbody>

            <FeatureRow
              title="QR Codes"
              free="1"
              basic="10"
              premium="30"
              platinum="∞"
            />

            <FeatureRow
              title="Bulk QR Codes"
              free={false}
              basic={false}
              premium={false}
              platinum={true}
            />

            <FeatureRow
              title="Custom Logo on QR"
              free={false}
              basic={false}
              premium={true}
              platinum={true}
            />

            <FeatureRow
              title="Frames on QR"
              free={false}
              basic={false}
              premium={true}
              platinum={true}
            />

            <FeatureRow
              title="Dynamic QR Codes"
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

export default QRFeatures;