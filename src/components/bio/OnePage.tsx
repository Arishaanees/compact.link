// import BioCards from "./BioCards";
// import FeatureItem from "./FeatureItem";

// const OnePage = () => {
//   return (
//     <section className="py-28">

//       <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-24 items-center">

//         <BioCards />

//         <div>

//           <h2 className="text-5xl font-bold leading-tight">
//             One page to
//             <br />
//             convert them all.
//           </h2>

//           <p className="text-gray-500 mt-8 leading-8">
//             Build beautiful Bio Pages that showcase your
//             important content in one place and turn visitors
//             into customers.
//           </p>

//           <div className="space-y-8 mt-10">

//             <FeatureItem
//               title="45+ Powerful Widgets"
//               description="Add videos, music, forms, products and much more."
//             />

//             <FeatureItem
//               title="Advanced Builder"
//               description="Create stunning layouts with drag and drop editing."
//             />

//             <FeatureItem
//               title="Smart Analytics"
//               description="Track every click with detailed visitor reports."
//             />

//           </div>

//           <button className="mt-10 text-sky-500 font-semibold">
//             Get Started Free →
//           </button>

//         </div>

//       </div>

//     </section>
//   );
// };

// export default OnePage;
import BioCards from "./BioCards";
import FeatureItem from "./FeatureItem";

const OnePage = () => {
  return (
    <section className="py-32 bg-white relative overflow-hidden">
      {/* Background Blur */}
      <div className="absolute -top-20 -left-20 w-72 h-72 bg-sky-100 rounded-full blur-3xl opacity-60"></div>

      <div className="absolute bottom-0 right-0 w-80 h-80 bg-pink-100 rounded-full blur-3xl opacity-50"></div>

      <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-28 items-center relative z-10">
        {/* Left Side Cards */}
        <BioCards />

        {/* Right Side Content */}
        <div>
          <span className="uppercase text-sky-500 tracking-widest font-semibold">
            Bio Profiles
          </span>

          <h2 className="text-5xl lg:text-6xl font-bold leading-tight mt-4">
            One page to
            <br />
            convert them all.
          </h2>

          <p className="mt-8 text-lg text-gray-500 leading-8">
            Build conversion-focused landing pages that showcase all your
            important content in one beautiful place. Turn visitors into
            customers with videos, products, forms and social links.
          </p>

          <div className="space-y-8 mt-12">
            <FeatureItem
              title="45+ Powerful Widgets"
              description="Embed videos, music, forms, newsletters, products and many more interactive widgets."
            />

            <FeatureItem
              title="Advanced Drag & Drop Builder"
              description="Create beautiful pages effortlessly with customizable layouts and flexible sections."
            />

            <FeatureItem
              title="Detailed Analytics"
              description="Track clicks, visitors, locations, devices and understand your audience in real time."
            />
          </div>

          <button className="mt-12 inline-flex items-center text-sky-500 font-bold text-lg hover:translate-x-1 duration-300">
            Get Started Free
            <span className="ml-2">→</span>
          </button>
        </div>
      </div>
    </section>
  );
};

export default OnePage;