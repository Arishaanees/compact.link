// const Premium = () => {
//   return (
//     <section className="max-w-5xl mx-auto mt-10 bg-white rounded-lg shadow p-10">
//       <div className="text-center">
//         <h2 className="text-4xl font-bold text-gray-800">
//           Want More Out Of Your Link?
//         </h2>

//         <p className="mt-4 text-gray-600">
//           Get higher limits, branded links, detailed analytics,
//           API access and much more.
//         </p>

//         <button className="mt-6 bg-green-600 hover:bg-green-700 text-white px-8 py-3 rounded-md font-semibold">
//           Create Account
//         </button>
//       </div>
//     </section>
//   );
// };

// export default Premium;
import { useNavigate } from "react-router-dom";

const Premium = () => {
  const navigate = useNavigate();

  return (
    <section className="max-w-5xl mx-auto mt-10 bg-white rounded-lg shadow p-10">
      <div className="text-center">
        <h2 className="text-4xl font-bold text-gray-800">
          Want More Out Of Your Link?
        </h2>

        <p className="mt-4 text-gray-600">
          Get higher limits, branded links, detailed analytics,
          API access and much more.
        </p>

        <button
          onClick={() => navigate("/home-two")}
          className="mt-6 bg-green-600 hover:bg-green-700 text-white px-8 py-3 rounded-md font-semibold"
        >
          Create Account
        </button>
      </div>
    </section>
  );
};

export default Premium;