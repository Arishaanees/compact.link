// import { Blog } from "../data/blogs";
// import { FaRegCalendarAlt } from "react-icons/fa";
// import { BsPersonCircle } from "react-icons/bs";

// interface Props {
//   blog: Blog;
// }

// const BlogCard = ({ blog }: Props) => {
//   return (
//     <div className="bg-white rounded-xl shadow-sm p-10 max-w-sm">

//       <h2 className="text-3xl text-sky-500 font-semibold mb-5">
//         {blog.title}
//       </h2>

//       <div className="flex items-center gap-4 text-sm text-gray-700">

//         <div className="flex items-center gap-2">
//           <BsPersonCircle className="text-green-600" />
//           By {blog.author}
//         </div>

//         <span className="text-sky-500">
//           {blog.category}
//         </span>

//         <FaRegCalendarAlt />

//       </div>

//       <p className="mt-3 font-medium">
//         {blog.date}
//       </p>

//       <p className="text-gray-700 leading-8 mt-6">
//         {blog.description}
//       </p>

//       <button className="mt-8 bg-sky-500 text-white px-6 py-3 rounded-lg hover:bg-sky-600">
//         Read more
//       </button>

//     </div>
//   );
// };

// export default BlogCard;
import type { Blog } from "../data/blogs";

interface Props {
  blog: Blog;
}

const BlogCard = ({ blog }: Props) => {
  return (
    <div className="bg-white p-5 rounded-xl shadow">
      <h2 className="text-xl font-bold">{blog.title}</h2>

      <p className="text-sm text-gray-500 mt-1">
        {blog.author} • {blog.category} • {blog.date}
      </p>

      <p className="mt-3 text-gray-600">
        {blog.description}
      </p>
    </div>
  );
};

export default BlogCard;