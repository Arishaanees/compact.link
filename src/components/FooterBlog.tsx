import { Link } from "react-router-dom";
import {
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaGithub,
} from "react-icons/fa";

const FooterBlog = () => {
  return (
    <footer className="bg-[#0B1F5F] text-white mt-24">
      <div className="max-w-7xl mx-auto px-6 py-16">

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">

          {/* Logo */}
          <div>
            <Link
              to="/"
              className="text-3xl font-bold text-sky-400"
            >
              Compact<span className="text-white">.Link</span>
            </Link>

            <p className="text-gray-300 mt-5 leading-7">
              Create short links, QR Codes and Bio Pages with
              analytics. Fast, secure and easy to use.
            </p>

            <div className="flex gap-4 mt-6 text-xl">
              <FaFacebookF className="hover:text-sky-400 cursor-pointer" />
              <FaInstagram className="hover:text-sky-400 cursor-pointer" />
              <FaLinkedinIn className="hover:text-sky-400 cursor-pointer" />
              <FaGithub className="hover:text-sky-400 cursor-pointer" />
            </div>
          </div>

          {/* Solutions */}
          <div>
            <h3 className="text-xl font-semibold mb-5">
              Solutions
            </h3>

            <ul className="space-y-3 text-gray-300">
              <li>
                <Link to="/">URL Shortener</Link>
              </li>

              <li>
                <Link to="/bio-profiles">Bio Profiles</Link>
              </li>

              <li>
                <Link to="/qr-codes">QR Codes</Link>
              </li>
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h3 className="text-xl font-semibold mb-5">
              Resources
            </h3>

            <ul className="space-y-3 text-gray-300">
              <li>
                <Link to="/blog">Blog</Link>
              </li>

              <li>
                <Link to="/pricing">Pricing</Link>
              </li>

              <li>
                <Link to="/">Help Center</Link>
              </li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h3 className="text-xl font-semibold mb-5">
              Company
            </h3>

            <ul className="space-y-3 text-gray-300">
              <li>About</li>
              <li>Privacy Policy</li>
              <li>Terms of Service</li>
              <li>Contact</li>
            </ul>
          </div>

        </div>

        <hr className="border-white/20 my-10" />

        <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-gray-400 text-sm">

          <p>
            © 2026 Compact.Link. All rights reserved.
          </p>

          <div className="flex gap-6">
            <Link to="/">Report Abuse</Link>
            <Link to="/">Status</Link>
          </div>

        </div>

      </div>
    </footer>
  );
};

export default FooterBlog;