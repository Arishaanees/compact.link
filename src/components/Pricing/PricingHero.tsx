import BillingToggle from "./BillingToggle";
import PricingGrid from "./PricingGrid";

const PricingHero = () => {
  return (
    <section className="py-24 bg-gray-50">

      <div className="text-center">

        <p className="text-sky-500 font-semibold uppercase tracking-widest">
          Simple Pricing
        </p>

        <h1 className="text-6xl font-bold mt-6">
          Choose the plan
          <br />
          that works for you
        </h1>

        <p className="text-gray-500 mt-8 text-lg">
          Transparent pricing with no hidden fees.
        </p>

      </div>

      <BillingToggle />

      <PricingGrid />

    </section>
  );
};

export default PricingHero;