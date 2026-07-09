// import { FaChevronDown } from "react-icons/fa";

// const Navbar = () => {
//   return (
//     <header className="w-full border-b border-gray-100">
//       <div className="container flex items-center justify-between h-20">

//         <div className="flex items-center gap-10">

//           <h2 className="text-2xl font-bold text-sky-500">
//             Compact<span className="text-slate-900">Link</span>
//           </h2>

//           <nav className="hidden lg:flex gap-8 text-[15px] font-medium">

//             <a
//               href="#"
//               className="flex items-center gap-1 hover:text-sky-500"
//             >
//               Solutions
//               <FaChevronDown size={10} />
//             </a>

//             <a href="#">Pricing</a>

//             <a href="#">Blog</a>

//             <a
//               href="#"
//               className="flex items-center gap-1 hover:text-sky-500"
//             >
//               Resources
//               <FaChevronDown size={10} />
//             </a>

//           </nav>

//         </div>

//         <div className="flex items-center gap-4">

//           <button className="font-medium hover:text-sky-500">
//             Login
//           </button>

//           <button className="bg-sky-500 hover:bg-sky-600 text-white px-5 py-3 rounded-md font-semibold">
//             Get Started
//           </button>

//         </div>

//       </div>
//     </header>
//   );
// };

// export default Navbar;
// import { Link } from "react-router-dom";
// import { FaChevronDown } from "react-icons/fa";

// const Navbar = () => {
//   return (
//     <header className="w-full border-b border-gray-100 bg-white">
//       <div className="container flex items-center justify-between h-20">

//         {/* Logo */}
//         {/* <Link to="/" className="text-2xl font-bold text-sky-500">
//           Compact<span className="text-slate-900">Link</span>
//         </Link> */}
//         <Link to="/" className="flex flex-col leading-none">

//   <span className="text-3xl font-bold text-sky-500">
//     Compact<span className="text-[#102B6C]">.Link</span>
//   </span>

//   <span className="text-[10px] text-gray-500 mt-1">
//     powered by NameSilo
//   </span>

// </Link>

//         {/* Menu */}
//         <nav className="hidden lg:flex gap-8 text-[15px] font-medium">

//           {/* Solutions Dropdown */}
//           <div className="relative group">

//             <button className="flex items-center gap-1 hover:text-sky-500">
//               Solutions
//               <FaChevronDown size={10} />
//             </button>

//             <div className="absolute left-0 top-full mt-3 w-56 rounded-xl bg-white shadow-xl border border-gray-200 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 z-50">

//               <Link
//                 to="/bio-profiles"
//                 className="block px-5 py-3 hover:bg-sky-50 hover:text-sky-500"
//               >
//                 Bio Profiles
//               </Link>

//               {/* <Link
//                 to="/home-two"
//                 className="block px-5 py-3 hover:bg-sky-50 hover:text-sky-500"
//               >
//                 QR Codes
//               </Link> */}
//               <Link
//   to="/qr-codes"
//   className="block px-5 py-3 hover:bg-sky-50 hover:text-sky-500"
// >
//   QR Codes
// </Link>

//               <Link
//                 to="/"
//                 className="block px-5 py-3 hover:bg-sky-50 hover:text-sky-500"
//               >
//                 URL Shortener
//               </Link>

//             </div>

//           </div>

//           {/* <a href="#" className="hover:text-sky-500">
//             Pricing
//           </a> */}
//           <Link
//   to="/pricing"
//   className="hover:text-sky-500"
// >
//   Pricing
// </Link>

//           <a href="#" className="hover:text-sky-500">
//             Blog
//           </a>

//           {/* <div className="flex items-center gap-1 hover:text-sky-500 cursor-pointer">
//             Resources
//             <FaChevronDown size={10} />
//           </div> */}
//           <div className="relative group">

//   <button className="flex items-center gap-1 hover:text-sky-500">
//     Resources
//     <FaChevronDown size={10} />
//   </button>

//   <div className="absolute left-0 top-full mt-3 w-56 rounded-xl bg-white shadow-xl border border-gray-200 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 z-50">

//     <Link
//       to="/blog"
//       className="block px-5 py-3 hover:bg-sky-50 hover:text-sky-500"
//     >
//       Blog
//     </Link>

//     <Link
//       to="/help-center"
//       className="block px-5 py-3 hover:bg-sky-50 hover:text-sky-500"
//     >
//       Help Center
//     </Link>

//     <Link
//       to="/developer-api"
//       className="block px-5 py-3 hover:bg-sky-50 hover:text-sky-500"
//     >
//       Developer API
//     </Link>

//     <Link
//       to="/contact"
//       className="block px-5 py-3 hover:bg-sky-50 hover:text-sky-500"
//     >
//       Contact
//     </Link>

//   </div>

// </div>

//         </nav>

//         {/* Right */}
//         <div className="flex items-center gap-4">

//           <button className="font-medium hover:text-sky-500">
//             Login
//           </button>

//           <button className="bg-sky-500 hover:bg-sky-600 text-white px-5 py-3 rounded-md font-semibold">
//             Get Started
//           </button>

//         </div>

//       </div>
//     </header>
//   );
// };

// export default Navbar;
// import { Link, NavLink } from "react-router-dom";
// import { FaChevronDown } from "react-icons/fa";

// const Navbar = () => {
//   return (
//     <header className="w-full border-b border-gray-100 bg-white">
//       <div className="max-w-7xl mx-auto px-6 flex items-center justify-between h-20">

//         {/* Logo */}
//         <Link to="/" className="flex flex-col leading-none">
//           <span className="text-3xl font-bold text-sky-500">
//             Compact<span className="text-[#102B6C]">.Link</span>
//           </span>

//           <span className="text-[10px] text-gray-500 mt-1">
//             powered by NameSilo
//           </span>
//         </Link>

//         {/* Menu */}
//         <nav className="hidden lg:flex gap-8 text-[15px] font-medium text-[#0F2B6C]">

//           {/* Solutions Dropdown */}
//           <div className="relative group">
//             <button className="flex items-center gap-1 hover:text-sky-500">
//               Solutions
//               <FaChevronDown size={10} />
//             </button>

//             <div className="absolute left-0 top-full mt-3 w-56 rounded-xl bg-white shadow-xl border border-gray-200 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 z-50">

//               <Link to="/bio-profiles" className="block px-5 py-3 hover:bg-sky-50 hover:text-sky-500">
//                 Bio Profiles
//               </Link>

//               <Link to="/qr-codes" className="block px-5 py-3 hover:bg-sky-50 hover:text-sky-500">
//                 QR Codes
//               </Link>

//               <Link to="/" className="block px-5 py-3 hover:bg-sky-50 hover:text-sky-500">
//                 URL Shortener
//               </Link>

//             </div>
//           </div>

//           {/* Pricing */}
//           {/* <Link to="/pricing" className="hover:text-sky-500">
//             Pricing
//           </Link> */}
//           <NavLink
//   to="/pricing"
//   className="hover:text-sky-500"
// >
//   Pricing
// </NavLink>

//           {/* Blog */}
//           <Link to="/blog" className="hover:text-sky-500">
//             Blog
//           </Link>

//           {/* Resources Dropdown */}
//           <div className="relative group">
//             <button className="flex items-center gap-1 hover:text-sky-500">
//               Resources
//               <FaChevronDown size={10} />
//             </button>

//             <div className="absolute left-0 top-full mt-3 w-56 rounded-xl bg-white shadow-xl border border-gray-200 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 z-50">

//               <Link to="/blog" className="block px-5 py-3 hover:bg-sky-50 hover:text-sky-500">
//                 Blog
//               </Link>

//               <Link to="/help-center" className="block px-5 py-3 hover:bg-sky-50 hover:text-sky-500">
//                 Help Center
//               </Link>

//               {/* <Link to="/developer-api" className="block px-5 py-3 hover:bg-sky-50 hover:text-sky-500">
//                 Developer API
//               </Link> */}
//               <NavLink
//   to="/developer-api"
//   className={({ isActive }) =>
//     `block px-5 py-3 hover:bg-sky-50 ${
//       isActive
//         ? "text-sky-500 font-semibold"
//         : "text-[#0F2B6C]"
//     }`
//   }
// >
//   Developer API
// </NavLink>

//               <Link to="/contact" className="block px-5 py-3 hover:bg-sky-50 hover:text-sky-500">
//                 Contact
//               </Link>

//             </div>
//           </div>

//         </nav>

//         {/* Right Buttons */}
//         <div className="flex items-center gap-4">

//           <button className="font-medium hover:text-sky-500">
//             Login
//           </button>

//           <button className="bg-sky-500 hover:bg-sky-600 text-white px-5 py-3 rounded-md font-semibold">
//             Get Started
//           </button>
//         </div>
//       </div>
//     </header>
//   );
// };

// export default Navbar;
import { Link, NavLink } from "react-router-dom";
import { FaChevronDown } from "react-icons/fa";

const Navbar = () => {

  const navStyle = ({ isActive }: { isActive: boolean }) =>
    `hover:text-sky-500 ${
      isActive ? "text-sky-500 font-semibold" : ""
    }`;


  return (
    <header className="w-full border-b border-gray-100 bg-white">

      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between h-20">


        {/* Logo */}

        <Link to="/" className="flex flex-col leading-none">

          <span className="text-3xl font-bold text-sky-500">
            Compact
            <span className="text-[#102B6C]">
              .Link
            </span>
          </span>


          <span className="text-[10px] text-gray-500 mt-1">
            powered by NameSilo
          </span>

        </Link>





        {/* Menu */}

        <nav className="hidden lg:flex gap-8 text-[15px] font-medium text-[#0F2B6C]">





          {/* Solutions */}

          <div className="relative group">


            <button className="flex items-center gap-1 hover:text-sky-500">

              Solutions

              <FaChevronDown size={10}/>

            </button>



            <div
              className="
              absolute
              left-0
              top-full
              mt-3
              w-56
              rounded-xl
              bg-white
              shadow-xl
              border
              border-gray-200
              opacity-0
              invisible
              group-hover:opacity-100
              group-hover:visible
              transition-all
              duration-300
              z-50
              "
            >


              <Link
                to="/bio-profiles"
                className="block px-5 py-3 hover:bg-sky-50 hover:text-sky-500"
              >
                Bio Profiles
              </Link>



              <Link
                to="/qr-codes"
                className="block px-5 py-3 hover:bg-sky-50 hover:text-sky-500"
              >
                QR Codes
              </Link>



              <Link
                to="/"
                className="block px-5 py-3 hover:bg-sky-50 hover:text-sky-500"
              >
                URL Shortener
              </Link>



            </div>


          </div>






          {/* Pricing */}

          <NavLink
            to="/pricing"
            className={navStyle}
          >
            Pricing
          </NavLink>





          {/* Blog */}

          <NavLink
            to="/blog"
            className={navStyle}
          >
            Blog
          </NavLink>








          {/* Resources */}

          <div className="relative group">


            <button className="flex items-center gap-1 hover:text-sky-500">

              Resources

              <FaChevronDown size={10}/>

            </button>



            <div
              className="
              absolute
              left-0
              top-full
              mt-3
              w-56
              rounded-xl
              bg-white
              shadow-xl
              border
              border-gray-200
              opacity-0
              invisible
              group-hover:opacity-100
              group-hover:visible
              transition-all
              duration-300
              z-50
              "
            >



              <Link
                to="/blog"
                className="block px-5 py-3 hover:bg-sky-50 hover:text-sky-500"
              >
                Blog
              </Link>




              <Link
                to="/help-center"
                className="block px-5 py-3 hover:bg-sky-50 hover:text-sky-500"
              >
                Help Center
              </Link>





              <NavLink
                to="/developer-api"
                className={({isActive}) =>
                  `
                  block
                  px-5
                  py-3
                  hover:bg-sky-50
                  hover:text-sky-500
                  ${
                    isActive
                    ? "text-sky-500 font-semibold"
                    : ""
                  }
                  `
                }
              >
                Developer API
              </NavLink>





              <Link
                to="/contact"
                className="block px-5 py-3 hover:bg-sky-50 hover:text-sky-500"
              >
                Contact
              </Link>



            </div>


          </div>


        </nav>






        {/* Buttons */}

        <div className="flex items-center gap-4">


          <button className="font-medium hover:text-sky-500">
            Login
          </button>



          <button
            className="
            bg-sky-500
            hover:bg-sky-600
            text-white
            px-5
            py-3
            rounded-md
            font-semibold
            "
          >
            Get Started
          </button>



        </div>



      </div>

    </header>
  );
};


export default Navbar;