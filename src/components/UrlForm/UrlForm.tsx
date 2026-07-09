const UrlForm = () => {
  return (
    <section className="max-w-3xl mx-auto bg-white rounded shadow p-8">

      <h2 className="text-4xl font-bold text-center mb-8">
        Paste the URL to be shortened
      </h2>

      <div className="flex">

        <input
          type="text"
          placeholder="Enter the link here"
          className="flex-1 border border-gray-300 p-4 rounded-l outline-none"
        />

        <button className="bg-blue-600 text-white px-8 rounded-r hover:bg-blue-700">
          Shorten URL
        </button>

      </div>

      <p className="text-center text-gray-500 mt-6">
        ShortURL is a free tool to shorten URLs and generate short links.
      </p>

      <p className="text-center text-gray-500">
        URL shortener allows to create a shortened link making it easy to share.
      </p>

    </section>
  );
};

export default UrlForm;