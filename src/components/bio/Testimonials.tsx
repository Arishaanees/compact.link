const testimonials = [
  {
    name: "Sarah Johnson",
    role: "Content Creator",
    image: "https://i.pravatar.cc/100?img=5",
    review:
      "CompactLink completely changed how I share my content. Beautiful bio pages and detailed analytics!",
  },
  {
    name: "David Smith",
    role: "Digital Marketer",
    image: "https://i.pravatar.cc/100?img=12",
    review:
      "The best bio link platform I've ever used. Highly recommended for creators and businesses.",
  },
  {
    name: "Emily Brown",
    role: "Influencer",
    image: "https://i.pravatar.cc/100?img=32",
    review:
      "Easy to customize, beautiful templates and excellent performance.",
  },
];

const Testimonials = () => {
  return (
    <section className="py-28 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6">

        <div className="text-center">

          <span className="uppercase tracking-widest text-sky-500 font-semibold">
            Testimonials
          </span>

          <h2 className="text-5xl font-bold mt-4">
            Loved by creators worldwide
          </h2>

        </div>

        <div className="grid md:grid-cols-3 gap-8 mt-16">

          {testimonials.map((item) => (

            <div
              key={item.name}
              className="bg-white rounded-3xl shadow-lg p-8"
            >

              <img
                src={item.image}
                className="w-20 h-20 rounded-full"
              />

              <h3 className="font-bold text-xl mt-5">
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