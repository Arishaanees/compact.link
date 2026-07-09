import { FiSearch } from "react-icons/fi";

const HelpHero = () => {
  return (
    <section className="bg-white rounded-2xl border border-gray-200 shadow-sm h-[500px] flex items-center justify-center">
      <div className="w-full max-w-5xl px-8">

        <h1 className="text-[56px] font-bold text-center text-[#112B67] mb-16">
          How can we help you?
        </h1>

        <div className="flex items-center bg-white border border-gray-300 rounded-full h-16 overflow-hidden">

          <div className="px-6 text-gray-500">
            <FiSearch size={20} />
          </div>

          <input
            type="text"
            placeholder="Search..."
            className="flex-1 outline-none text-lg"
          />

          <button className="bg-sky-500 hover:bg-sky-600 text-white rounded-full h-12 px-10 mr-2 font-medium">
            Search
          </button>

        </div>

      </div>
    </section>
  );
};

export default HelpHero;