const BillingToggle = () => {
  return (
    <div className="flex justify-center mt-10">

      <div className="bg-white rounded-full shadow-lg p-1 flex">

        <button className="px-8 py-3 rounded-full text-gray-700">
          Lifetime
        </button>

        <button className="px-8 py-3 rounded-full bg-sky-500 text-white font-semibold">
          Monthly
        </button>

        <button className="px-8 py-3 rounded-full text-gray-700 relative">
          Yearly

          <span className="absolute -top-3 right-0 bg-green-500 text-white text-[10px] px-2 py-1 rounded-full">
            Save 17%
          </span>

        </button>

      </div>

    </div>
  );
};

export default BillingToggle;