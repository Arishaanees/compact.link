import {
  FaSpotify,
  FaInstagram,
  FaYoutube,
  FaShoppingBag,
} from "react-icons/fa";

const SocialWidgets = () => {
  return (
    <div className="relative h-[550px] flex justify-center items-center">

      {/* Background */}

      <div className="absolute w-96 h-96 bg-sky-100 rounded-full blur-3xl opacity-60"></div>

      {/* Spotify */}

      <div className="absolute top-0 left-8 bg-green-500 text-white rounded-3xl shadow-xl w-52 p-5">
        <FaSpotify size={35} />

        <h3 className="font-bold text-lg mt-4">
          Spotify
        </h3>

        <p className="text-sm opacity-90 mt-2">
          Listen to our latest podcast.
        </p>

        <button className="bg-white text-green-600 rounded-full w-full py-2 mt-5">
          Listen
        </button>
      </div>

      {/* Instagram */}

      <div className="absolute top-20 right-4 bg-pink-500 text-white rounded-3xl shadow-xl w-56 p-5">

        <FaInstagram size={35} />

        <h3 className="font-bold text-lg mt-4">
          Instagram
        </h3>

        <button className="bg-white text-pink-500 rounded-full w-full py-2 mt-6">
          Follow
        </button>

      </div>

      {/* Center */}

      <div className="relative z-20 bg-white rounded-3xl shadow-2xl p-8 w-72">

        <img
          src="https://i.pravatar.cc/150?img=32"
          className="w-24 h-24 rounded-full mx-auto"
        />

        <h2 className="text-2xl font-bold text-center mt-4">
          Madison
        </h2>

        <p className="text-center text-gray-500 mt-2">
          Creator • Designer
        </p>

        <button className="bg-sky-500 text-white rounded-full w-full py-3 mt-8">
          Visit Profile
        </button>

      </div>

      {/* YouTube */}

      <div className="absolute bottom-5 left-0 bg-red-500 text-white rounded-3xl shadow-xl w-52 p-5">

        <FaYoutube size={35} />

        <h3 className="font-bold text-lg mt-4">
          YouTube
        </h3>

        <button className="bg-white text-red-500 rounded-full w-full py-2 mt-5">
          Subscribe
        </button>

      </div>

      {/* Shop */}

      <div className="absolute bottom-0 right-0 bg-indigo-500 text-white rounded-3xl shadow-xl w-52 p-5">

        <FaShoppingBag size={35} />

        <h3 className="font-bold text-lg mt-4">
          Store
        </h3>

        <button className="bg-white text-indigo-500 rounded-full w-full py-2 mt-5">
          Shop Now
        </button>

      </div>

    </div>
  );
};

export default SocialWidgets;