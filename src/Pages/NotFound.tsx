import Header from "../components/Header/Header";
import Footer from "../components/Footer/Footer";
import { SearchX, Globe2, Headset } from "lucide-react";

const NotFound = () => {
  return (
    <div className="bg-gray-100 min-h-screen">
      <Header />

      <main className="bg-white py-20">
        <div className="max-w-6xl mx-auto px-5">

          <div className="text-center">
            <h1 className="text-5xl font-bold text-gray-700">
              404 Not Found
            </h1>

            <p className="text-gray-600 mt-4">
              This link does not exist.
            </p>

            <button
              className="mt-8 bg-sky-600 hover:bg-sky-700 text-white px-8 py-3 rounded"
              onClick={() => (window.location.href = "/")}
            >
              Go to Homepage
            </button>
          </div>

          <div className="grid md:grid-cols-3 gap-12 mt-20">

            <div className="text-center">
              <SearchX size={60} className="mx-auto text-gray-500" />
              <h3 className="text-3xl font-semibold mt-5">
                Check the URL
              </h3>
              <p className="text-gray-500 mt-3">
                Review for typographical errors, the links are case sensitive
              </p>
            </div>

            <div className="text-center">
              <Globe2 size={60} className="mx-auto text-gray-500" />
              <h3 className="text-3xl font-semibold mt-5">
                Ask for the correct link
              </h3>
              <p className="text-gray-500 mt-3">
                Ask the sender of this link to resend the correct link.
              </p>
            </div>

            <div className="text-center">
              <Headset size={60} className="mx-auto text-gray-500" />
              <h3 className="text-3xl font-semibold mt-5">
                Contact Support
              </h3>
              <p className="text-gray-500 mt-3">
                If you need assistance, contact our support team.
              </p>
            </div>

          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default NotFound;