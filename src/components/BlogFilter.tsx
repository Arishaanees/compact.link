import { FiSearch } from "react-icons/fi";
import { BsBriefcase } from "react-icons/bs";

const BlogFilter = () => {
  return (
    <div className="flex flex-col md:flex-row justify-between items-center mt-8 gap-5">

      <div className="flex gap-3">

        <button className="border rounded-lg px-5 py-2 bg-white text-sky-500 shadow-sm">
          All
        </button>

        <button className="flex items-center gap-2 border rounded-lg px-5 py-2 bg-white">
          <BsBriefcase />
          General
        </button>

      </div>

      <div className="flex border rounded-lg overflow-hidden w-full md:w-[420px] bg-white">

        <div className="px-4 flex items-center">
          <FiSearch />
        </div>

        <input
          type="text"
          placeholder="Search..."
          className="flex-1 outline-none px-2"
        />

        <button className="bg-sky-500 text-white px-5">
          Search
        </button>

      </div>

    </div>
  );
};

export default BlogFilter;