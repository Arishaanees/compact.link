import BioProfileCard from "./BioProfileCard";

const BioHero = () => {
  return (

    <section className="py-24 bg-white">

      <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-20 items-center">

        <div>

          <h1 className="text-6xl font-bold leading-tight">

            Dynamic
            <br />
            Bio Pages

          </h1>

          <p className="mt-8 text-gray-500 text-lg leading-8">

            Transform your social media presence into a
            powerful lead generation machine.

            Create stunning bio pages that convert
            visitors into customers.

          </p>

          <div className="flex mt-10 shadow rounded-lg overflow-hidden max-w-md">

            <input
              className="flex-1 px-5 py-4 outline-none"
              placeholder="https://compact.link/"
            />

            <button className="bg-sky-500 text-white px-6">

              Reserve

            </button>

          </div>

          <div className="flex gap-5 mt-8">

            <button className="bg-sky-500 text-white px-8 py-4 rounded-lg">

              Get Started Free

            </button>

            <button className="font-semibold">

              Contact Sales

            </button>

          </div>

        </div>

        <div className="flex justify-center">

          <BioProfileCard />

        </div>

      </div>

    </section>

  );
};

export default BioHero;