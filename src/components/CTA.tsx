const CTA = () => {
  return (
    <section className="py-28">

      <div className="container">

        <div className="bg-sky-500 rounded-3xl text-white p-16 text-center">

          <h2 className="text-5xl font-bold">
            Ready to grow your business?
          </h2>

          <p className="mt-6 text-lg opacity-90 max-w-2xl mx-auto">
            Join thousands of businesses using CompactLink
            to shorten links, create QR codes and track campaigns.
          </p>

          <div className="flex justify-center gap-5 mt-10 flex-wrap">

            <button className="bg-white text-sky-600 px-8 py-4 rounded-lg font-bold">
              Get Started Free
            </button>

            <button className="border border-white px-8 py-4 rounded-lg">
              Contact Sales
            </button>

          </div>

        </div>

      </div>

    </section>
  );
};

export default CTA;