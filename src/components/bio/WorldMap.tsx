const countries = [
  { name: "United States", percent: "42%" },
  { name: "United Kingdom", percent: "21%" },
  { name: "Germany", percent: "15%" },
  { name: "Pakistan", percent: "12%" },
  { name: "Canada", percent: "10%" },
];

const WorldMap = () => {
  return (
    <div className="bg-white rounded-3xl shadow-2xl p-8">

      <h3 className="text-xl font-bold mb-6">
        Visitor Analytics
      </h3>

      <div className="h-56 rounded-2xl bg-gradient-to-br from-sky-50 to-blue-100 flex items-center justify-center">

        <h2 className="text-7xl">
          🌍
        </h2>

      </div>

      <div className="mt-8 space-y-4">

        {countries.map((item) => (

          <div
            key={item.name}
            className="flex justify-between items-center"
          >

            <span>{item.name}</span>

            <span className="font-bold text-sky-500">
              {item.percent}
            </span>

          </div>

        ))}

      </div>

    </div>
  );
};

export default WorldMap;