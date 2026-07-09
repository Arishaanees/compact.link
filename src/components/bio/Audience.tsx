import SocialWidgets from "./SocialWidgets";
import { FaCheckCircle } from "react-icons/fa";

const Audience = () => {
  return (
    <section className="py-32 bg-white">

      <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-24 items-center">

        <div>

          <span className="uppercase tracking-widest text-sky-500 font-semibold">
            Audience
          </span>

          <h2 className="text-5xl lg:text-6xl font-bold mt-4 leading-tight">
            Connect with
            <br />
            your audience.
          </h2>

          <p className="mt-8 text-lg text-gray-500 leading-8">
            Share all your important content from one beautiful bio page.
            Grow followers, customers and subscribers with customizable widgets.
          </p>

          <div className="space-y-8 mt-12">

            <div className="flex gap-4">
              <FaCheckCircle className="text-sky-500 mt-1" />
              <div>
                <h3 className="font-bold">
                  Social Integrations
                </h3>
                <p className="text-gray-500">
                  Instagram, Spotify, YouTube and more.
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <FaCheckCircle className="text-sky-500 mt-1" />
              <div>
                <h3 className="font-bold">
                  Sell Products
                </h3>
                <p className="text-gray-500">
                  Add your store directly to your bio.
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <FaCheckCircle className="text-sky-500 mt-1" />
              <div>
                <h3 className="font-bold">
                  Unlimited Widgets
                </h3>
                <p className="text-gray-500">
                  Videos, music, forms, newsletters and much more.
                </p>
              </div>
            </div>

          </div>

          <button className="mt-10 bg-sky-500 hover:bg-sky-600 text-white px-8 py-4 rounded-xl">
            Get Started Free
          </button>

        </div>

        <SocialWidgets />

      </div>

    </section>
  );
};

export default Audience;