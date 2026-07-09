import FeatureRow from "./FeatureRow";

const ManagementFeatures = () => {
  return (
    <section className="max-w-7xl mx-auto px-6 mt-10">

      <div className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">

        <div className="bg-slate-800 text-white px-6 py-4 text-xl font-bold">
          Management Features
        </div>

        <table className="w-full">

          <tbody>

            <FeatureRow
              title="Branded Domains"
              free="∞"
              basic="∞"
              premium="∞"
              platinum="∞"
            />

            <FeatureRow
              title="Tracking Pixels"
              free="1"
              basic="∞"
              premium="∞"
              platinum="∞"
            />

            <FeatureRow
              title="Channels"
              free={false}
              basic={false}
              premium="∞"
              platinum="∞"
            />

            <FeatureRow
              title="Campaigns"
              free={false}
              basic={false}
              premium={true}
              platinum={true}
            />

            <FeatureRow
              title="Team Members"
              free="1"
              basic="3"
              premium="5"
              platinum="10"
            />

            <FeatureRow
              title="Premium Domains"
              free={false}
              basic={false}
              premium={false}
              platinum={true}
            />

            <FeatureRow
              title="Developer API"
              free={false}
              basic={true}
              premium={true}
              platinum={true}
            />

            <FeatureRow
              title="API Rate Limit"
              free="1/min"
              basic="10/min"
              premium="10/min"
              platinum="30/min"
            />

            <FeatureRow
              title="Import Links"
              free={false}
              basic={false}
              premium={true}
              platinum={true}
            />

            <FeatureRow
              title="Export Data"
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

export default ManagementFeatures;