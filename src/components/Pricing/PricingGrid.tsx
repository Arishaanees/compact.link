import PricingCard from "./PricingCard";

const PricingGrid = () => {
  return (
    <section className="mt-16">

      <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-4 md:grid-cols-2 gap-8">

        <PricingCard
          plan="Free"
          price="$0"
          shortLinks="1"
          clicks="20/mo"
          qrCodes="1"
          bioPages="1"
        />

        <PricingCard
          plan="Basic"
          price="$9.99"
          shortLinks="10"
          clicks="∞"
          qrCodes="10"
          bioPages="10"
        />

        <PricingCard
          plan="Premium"
          price="$19.99"
          shortLinks="200"
          clicks="∞"
          qrCodes="30"
          bioPages="30"
          popular
        />

        <PricingCard
          plan="Platinum"
          price="$49.99"
          shortLinks="∞"
          clicks="∞"
          qrCodes="∞"
          bioPages="∞"
        />

      </div>

    </section>
  );
};

export default PricingGrid;