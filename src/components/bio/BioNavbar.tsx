import { Link } from "react-router-dom";
import { FaChevronDown } from "react-icons/fa";

const BioNavbar = () => {
  return (
    <header className="w-full bg-white border-b border-gray-100 sticky top-0 z-50">

      <div className="max-w-7xl mx-auto px-6 h-20 flex justify-between items-center">

        <Link
          to="/"
          className="text-2xl font-extrabold text-sky-500"
        >
          Compact<span className="text-gray-900">.Link</span>
        </Link>

        <nav className="hidden lg:flex gap-8 font-medium">

          <div className="flex items-center gap-1 cursor-pointer hover:text-sky-500">
            Solutions
            <FaChevronDown size={10} />
          </div>

          <a href="#">Pricing</a>

          <a href="#">Blog</a>

          <div className="flex items-center gap-1 cursor-pointer">
            Resources
            <FaChevronDown size={10} />
          </div>

        </nav>

        <div className="flex gap-4">

          <button>
            Login
          </button>

          <button className="bg-sky-500 text-white px-5 py-3 rounded-lg">
            Get Started
          </button>

        </div>

      </div>

    </header>
  );
};

export default BioNavbar;