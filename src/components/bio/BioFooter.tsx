const BioFooter = () => {
  return (
    <footer className="bg-slate-900 text-gray-300 pt-20 pb-10">

      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-4 gap-10">

        <div>

          <h2 className="text-3xl font-bold text-white">
            Compact.Link
          </h2>

          <p className="mt-5 text-gray-400">
            The complete platform for bio pages,
            QR codes and smart links.
          </p>

        </div>

        <div>

          <h3 className="text-white font-semibold mb-5">
            Product
          </h3>

          <ul className="space-y-3">

            <li>Bio Profiles</li>

            <li>QR Codes</li>

            <li>URL Shortener</li>

            <li>Analytics</li>

          </ul>

        </div>

        <div>

          <h3 className="text-white font-semibold mb-5">
            Company
          </h3>

          <ul className="space-y-3">

            <li>About</li>

            <li>Pricing</li>

            <li>Blog</li>

            <li>Contact</li>

          </ul>

        </div>

        <div>

          <h3 className="text-white font-semibold mb-5">
            Resources
          </h3>

          <ul className="space-y-3">

            <li>Help Center</li>

            <li>Privacy</li>

            <li>Terms</li>

            <li>API</li>

          </ul>

        </div>

      </div>

      <div className="max-w-7xl mx-auto px-6 border-t border-gray-700 mt-16 pt-8 text-center text-gray-500">
        © 2026 Compact.Link — All Rights Reserved.
      </div>

    </footer>
  );
};

export default BioFooter;