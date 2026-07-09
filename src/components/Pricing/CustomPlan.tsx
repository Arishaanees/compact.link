const CustomPlan = () => {
  return (
    <section className="max-w-7xl mx-auto px-6 py-16">

      <div className="rounded-2xl bg-slate-800 px-10 py-12 flex flex-col lg:flex-row items-center justify-between gap-8">

        <div>

          <h2 className="text-4xl font-bold text-white">
            Need a custom plan?
          </h2>

          <p className="mt-4 text-gray-300 max-w-2xl">
            If our existing plans don't meet your requirements,
            we'll create a custom solution tailored specifically
            for your business.
          </p>

        </div>

        <button className="bg-sky-500 hover:bg-sky-600 transition text-white px-8 py-4 rounded-lg font-semibold whitespace-nowrap">
          Contact Sales
        </button>

      </div>

    </section>
  );
};

export default CustomPlan;