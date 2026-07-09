const PricingFooter = () => {
  return (
    <footer className="bg-slate-900 text-gray-300 pt-20 pb-10">

      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-4 gap-10">

        <div>

          <h2 className="text-3xl font-bold text-white">
            Compact.Link
          </h2>

          <p className="mt-5">
            Smart Links, QR Codes & Bio Pages.
          </p>

        </div>

        <div>

          <h3 className="text-white font-semibold mb-5">
            Product
          </h3>

          <ul className="space-y-3">
            <li>Short Links</li>
            <li>QR Codes</li>
            <li>Bio Profiles</li>
          </ul>

        </div>

        <div>

          <h3 className="text-white font-semibold mb-5">
            Company
          </h3>

          <ul className="space-y-3">
            <li>Pricing</li>
            <li>Blog</li>
            <li>About</li>
          </ul>

        </div>

        <div>

          <h3 className="text-white font-semibold mb-5">
            Support
          </h3>

          <ul className="space-y-3">
            <li>Help Center</li>
            <li>Privacy</li>
            <li>Terms</li>
          </ul>

        </div>

      </div>

      <div className="border-t border-gray-700 mt-16 pt-8 text-center text-gray-500">
        © 2026 Compact.Link. All Rights Reserved.
      </div>

    </footer>
  );
};

export default PricingFooter;