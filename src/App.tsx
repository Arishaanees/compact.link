// import { BrowserRouter, Routes, Route } from "react-router-dom";

// import Home from "./pages/Home";
// import HomeTwo from "./pages/HomeTwo";
// import BioProfiles from "./pages/BioProfiles";
// import QrCodes from "./pages/QrCodes";
// import NotFound from "./pages/NotFound";
// import Pricing from "./pages/Pricing";

// function App() {
//   return (
//     <BrowserRouter>
//       <Routes>
//         <Route path="/" element={<Home />} />
//         <Route path="/home-two" element={<HomeTwo />} />
//         <Route path="/bio-profiles" element={<BioProfiles />} />
//         <Route path="/qr-codes" element={<QrCodes />} />

//         <Route path="*" element={<NotFound />} />
//           <Route path="/pricing" element={<Pricing />} />

//       </Routes>
//     </BrowserRouter>
//   );
// }

// export default App;
// import { BrowserRouter, Routes, Route } from "react-router-dom";

// import Home from "./pages/Home";
// import HomeTwo from "./pages/HomeTwo";
// import BioProfiles from "./pages/BioProfiles";
// import QrCodes from "./pages/QrCodes";
// import Pricing from "./pages/Pricing";
// import Blog from "./pages/Blog";
// import NotFound from "./pages/NotFound";
// import HelpCenter from "./pages/HelpCenter";


// function App() {
//   return (
//     <BrowserRouter>
//       <Routes>
//         <Route path="/" element={<Home />} />
//         <Route path="/home-two" element={<HomeTwo />} />
//         <Route path="/bio-profiles" element={<BioProfiles />} />
//         <Route path="/qr-codes" element={<QrCodes />} />
//         <Route path="/pricing" element={<Pricing />} />
//         <Route path="/blog" element={<Blog />} />
//         <Route path="/help-center" element={<HelpCenter />} />

//         {/* 404 Page */}
//         <Route path="*" element={<NotFound />} />
//       </Routes>
//     </BrowserRouter>
//   );
// }

// export default App;
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import HomeTwo from "./pages/HomeTwo";
import BioProfiles from "./pages/BioProfiles";
import QrCodes from "./pages/QrCodes";
import Pricing from "./pages/Pricing";
import Blog from "./pages/Blog";
import HelpCenter from "./pages/HelpCenter";
import DeveloperApi from "./pages/DeveloperApi";
import Contact from "./pages/Contact";
import Affiliate from "./pages/Affiliate";
import NotFound from "./pages/NotFound";


function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Home */}
        <Route path="/" element={<Home />} />
        <Route path="/home-two" element={<HomeTwo />} />

        {/* Solutions */}
        <Route path="/bio-profiles" element={<BioProfiles />} />
        <Route path="/qr-codes" element={<QrCodes />} />

        {/* Main Pages */}
        <Route path="/pricing" element={<Pricing />} />
        <Route path="/blog" element={<Blog />} />

        {/* Resources */}
        <Route path="/help-center" element={<HelpCenter />} />
        <Route path="/developer-api" element={<DeveloperApi />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/affiliate" element={<Affiliate />} />

        {/* 404 */}
        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;