// // import BlogHero from "../components/BlogHero";
// // import BlogFilter from "../components/BlogFilter";
// // import BlogCard from "../components/BlogCard";
// // import { blogs } from "../data/blogs";
// // import Footer from "../components/Footer";

// // const Blog = () => {
// //   return (
// //     <div className="bg-[#F7F8FB] min-h-screen">

// //       <div className="max-w-7xl mx-auto px-6 py-10">

// //         <BlogHero />

// //         <BlogFilter />

// //         <div className="grid md:grid-cols-3 gap-8 mt-12">

// //           {blogs.map((blog) => (
// //             <BlogCard
// //               key={blog.id}
// //               blog={blog}
// //             />
// //           ))}

// //         </div>

// //       </div>

// //     </div>
// //   );
// // };

// // export default Blog;
// import BlogHero from "../components/BlogHero";
// import BlogFilter from "../components/BlogFilter";
// import BlogCard from "../components/BlogCard";
// import Footer from "../components/Footer";
// import { blogs } from "../data/blogs";

// const Blog = () => {
//   return (
//     <div className="bg-[#F7F8FB] min-h-screen">
//       <div className="max-w-7xl mx-auto px-6 py-10">
//         <BlogHero />

//         <BlogFilter />

//         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-12">
//           {blogs.map((blog) => (
//             <BlogCard
//               key={blog.id}
//               blog={blog}
//             />
//           ))}
//         </div>
//       </div>

//       {/* Footer */}
//       <Footer />
//     </div>
//   );
// };

// export default Blog;
import Navbar from "../components/Navbar";
import BlogHero from "../components/BlogHero";
import BlogFilter from "../components/BlogFilter";
import BlogCard from "../components/BlogCard";
import Footer from "../components/Footer";
import { blogs } from "../data/blogs";

const Blog = () => {
  return (
    <div className="bg-[#F7F8FB] min-h-screen">
      <Navbar />

      <div className="max-w-7xl mx-auto px-6 py-10">
        <BlogHero />

        <BlogFilter />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-12">
          {blogs.map((blog) => (
            <BlogCard key={blog.id} blog={blog} />
          ))}
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default Blog;