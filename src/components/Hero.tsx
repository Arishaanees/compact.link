const Hero = () => {
  return (
    <section className="py-24">

      <div className="container text-center">

        <p className="text-sky-500 font-semibold uppercase tracking-wider">
          LINK MANAGEMENT PLATFORM
        </p>

        <h1 className="text-6xl font-extrabold mt-5 leading-tight">
          Transform Links.
          <br />
          Amplify Results.
        </h1>

        <p className="max-w-3xl mx-auto mt-8 text-gray-500 text-lg leading-8">
          Create branded short URLs, dynamic QR Codes,
          bio pages and detailed analytics from one place.
        </p>

        <div className="flex justify-center gap-5 mt-10">

          <button className="bg-sky-500 hover:bg-sky-600 text-white px-8 py-4 rounded-lg font-semibold">
            Get Started Free
          </button>

          <button className="border border-sky-500 text-sky-500 hover:bg-sky-50 px-8 py-4 rounded-lg font-semibold">
            Learn More
          </button>

        </div>

        {/* URL Shortener Card */}

        <div className="bg-white rounded-2xl shadow-xl max-w-3xl mx-auto mt-20 p-8">

          <div className="flex flex-col gap-5">

            <input
              type="text"
              placeholder="Paste your long URL"
              className="border rounded-lg p-4 outline-none"
            />

            <input
              type="text"
              placeholder="Custom Alias (optional)"
              className="border rounded-lg p-4 outline-none"
            />

            <button className="bg-sky-500 text-white rounded-lg py-4 font-semibold">
              Shorten URL
            </button>

          </div>

        </div>

      </div>

    </section>
  );
};

export default Hero;