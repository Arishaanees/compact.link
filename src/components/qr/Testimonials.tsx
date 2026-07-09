const testimonials = [
  {
    name: "Sarah Johnson",
    role: "Marketing Manager",
    review:
      "Creating branded QR codes has never been easier.",
  },
  {
    name: "David Lee",
    role: "Restaurant Owner",
    review:
      "Perfect for digital menus and customer engagement.",
  },
  {
    name: "Emily Brown",
    role: "Retail Brand",
    review:
      "Analytics helped us improve every campaign.",
  },
];

const Testimonials = () => {
  return (
    <section className="py-28 bg-gray-50">

      <div className="max-w-7xl mx-auto px-6">

        <h2 className="text-5xl font-bold text-center">
          Trusted by thousands
        </h2>

        <div className="grid md:grid-cols-3 gap-8 mt-16">

          {testimonials.map((item) => (

            <div
              key={item.name}
              className="bg-white rounded-2xl shadow-lg p-8"
            >

              <h3 className="font-bold text-xl">
                {item.name}
              </h3>

              <p className="text-sky-500 text-sm">
                {item.role}
              </p>

              <p className="text-gray-500 mt-6 leading-8">
                {item.review}
              </p>

            </div>

          ))}

        </div>

      </div>

    </section>
  );
};

export default Testimonials;