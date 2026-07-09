import {
  FaInstagram,
  FaFacebook,
} from "react-icons/fa";

const BioProfileCard = () => {
  return (

    <div className="bg-sky-500 rounded-xl shadow-2xl overflow-hidden w-[360px]">

      <div className="bg-white px-4 py-3 text-sm">

        https://compact.link/yourname

      </div>

      <div className="p-8 text-center">

        <img
          src="https://i.pravatar.cc/150?img=32"
          className="w-24 h-24 rounded-full mx-auto border-4 border-white"
        />

        <h2 className="text-white text-3xl font-bold mt-4">
          Madison
        </h2>

        <div className="flex justify-center gap-4 mt-2 text-white">

          <FaFacebook />

          <FaInstagram />

        </div>

        <button className="bg-white rounded-lg w-full mt-8 py-4 font-semibold">

          👕 New Merch

        </button>

        <button className="bg-white rounded-lg w-full mt-4 py-4 font-semibold">

          🛍 Shop

        </button>

      </div>

    </div>

  );
};

export default BioProfileCard;