const countries = [
  { name: "United States", value: "42%" },
  { name: "United Kingdom", value: "24%" },
  { name: "Germany", value: "15%" },
  { name: "Pakistan", value: "11%" },
  { name: "Canada", value: "8%" },
];

const WorldMap = () => {
  return (
    <div className="bg-white rounded-3xl shadow-xl p-8">

      <h3 className="text-2xl font-bold mb-6">
        Visitor Analytics
      </h3>

      <div className="h-64 rounded-2xl bg-gradient-to-br from-sky-50 to-blue-100 flex items-center justify-center">
        <span className="text-8xl">🌍</span>
      </div>

      <div className="mt-8 space-y-4">

        {countries.map((country) => (

          <div
            key={country.name}
            className="flex justify-between border-b pb-2"
          >
            <span>{country.name}</span>

            <span className="font-bold text-sky-500">
              {country.value}
            </span>

          </div>

        ))}

      </div>

    </div>
  );
};

export default WorldMap;