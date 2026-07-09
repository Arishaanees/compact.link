const stats = [
  {
    value: "87%",
    label: "Higher Scan Rate",
  },
  {
    value: "300%",
    label: "More Engagement",
  },
  {
    value: "2.5B",
    label: "QR Scans",
  },
  {
    value: "95%",
    label: "Customer Satisfaction",
  },
];

const StatsSection = () => {
  return (
    <section className="py-24 bg-sky-500">

      <div className="max-w-7xl mx-auto px-6">

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-10">

          {stats.map((item) => (

            <div
              key={item.label}
              className="text-center text-white"
            >

              <h2 className="text-5xl font-bold">
                {item.value}
              </h2>

              <p className="mt-3 text-lg opacity-90">
                {item.label}
              </p>

            </div>

          ))}

        </div>

      </div>

    </section>
  );
};

export default StatsSection;