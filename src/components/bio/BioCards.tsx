import {
  FaInstagram,
  FaYoutube,
  FaTiktok,
} from "react-icons/fa";

const BioCards = () => {
  return (
    <div className="relative flex justify-center items-center h-[500px]">

      {/* Decorative Circles */}

      <div className="absolute w-80 h-80 rounded-full bg-sky-100 blur-3xl opacity-60"></div>

      <div className="absolute top-5 left-10 w-5 h-5 rounded-full bg-sky-300"></div>
      <div className="absolute bottom-10 right-5 w-4 h-4 rounded-full bg-pink-300"></div>

      {/* Left */}

      <div className="absolute left-0 top-28 bg-gradient-to-br from-pink-400 to-red-400 rounded-2xl p-6 w-56 shadow-2xl rotate-[-10deg] float-animation">

        <img
          src="https://i.pravatar.cc/80?img=30"
          className="w-16 h-16 rounded-full mx-auto border-4 border-white"
        />

        <h3 className="text-white text-center mt-4 font-bold">
          Laura
        </h3>

        <button className="bg-white rounded-full py-2 mt-6 w-full text-pink-500 flex items-center justify-center gap-2">
          <FaInstagram />
          Listen
        </button>

      </div>

      {/* Center */}

      <div className="relative z-20 bg-sky-500 rounded-3xl shadow-2xl p-8 w-72 float-animation-delay">

        <img
          src="https://i.pravatar.cc/90?img=12"
          className="w-20 h-20 rounded-full mx-auto border-4 border-white"
        />

        <h2 className="text-white text-3xl font-bold text-center mt-4">
          Steve
        </h2>

        <div className="space-y-3 mt-8">

          <button className="bg-white rounded-full py-3 w-full flex justify-center gap-2 items-center text-sky-600">
            <FaYoutube />
            Subscribe
          </button>

          <button className="bg-white rounded-full py-3 w-full flex justify-center gap-2 items-center text-sky-600">
            <FaTiktok />
            Our Videos
          </button>

          <button className="bg-white rounded-full py-3 w-full flex justify-center gap-2 items-center text-sky-600">
            <FaInstagram />
            Follow us
          </button>

        </div>

      </div>

      {/* Right */}

      <div className="absolute right-0 top-24 bg-gradient-to-br from-blue-400 to-indigo-500 rounded-2xl p-6 w-56 shadow-2xl rotate-[10deg] float-animation-delay2">

        <img
          src="https://i.pravatar.cc/80?img=48"
          className="w-16 h-16 rounded-full mx-auto border-4 border-white"
        />

        <h3 className="text-white text-center mt-4 font-bold">
          Tom
        </h3>

        <button className="bg-white rounded-full py-2 mt-6 w-full text-blue-500">
          Subscribe
        </button>

      </div>

    </div>
  );
};

export default BioCards;