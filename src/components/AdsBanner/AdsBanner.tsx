const AdsBanner = () => {
  return (
    <div className="max-w-3xl mx-auto mt-6 bg-white border rounded-lg p-6 shadow-sm">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-2xl font-bold text-blue-600">NameSilo</h3>
          <p className="text-sm text-gray-500">
            Domains • Hosting • Email
          </p>
        </div>

        <button className="bg-blue-600 text-white px-5 py-2 rounded-md hover:bg-blue-700">
          Search
        </button>
      </div>
    </div>
  );
};

export default AdsBanner;