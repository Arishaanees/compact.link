import FeatureCard from "./FeatureCard";

const Features = () => {
  return (
    <section className="py-24 bg-gray-50">

      <div className="container">

        <div className="text-center">

          <h2 className="text-5xl font-bold">
            Everything you need to dominate
            <br />
            digital marketing
          </h2>

          <p className="max-w-3xl mx-auto mt-6 text-gray-500 leading-8">
            Supercharge your campaigns with intelligent links,
            dynamic QR codes, bio pages and detailed analytics.
          </p>

        </div>

        <div className="grid lg:grid-cols-3 md:grid-cols-2 gap-8 mt-16">

          <FeatureCard
            title="Smart URL Shortener"
            description="Create branded links with detailed analytics, custom aliases, expiration dates and password protection."
            features={[
              "Branded Links",
              "Custom Alias",
              "QR Codes",
              "Password Protection",
              "Analytics",
            ]}
          />

          <FeatureCard
            title="Dynamic Bio Pages"
            description="Build beautiful link-in-bio pages that showcase your content, social media and products."
            features={[
              "Unlimited Blocks",
              "Themes",
              "Social Links",
              "Music",
              "Custom Domain",
            ]}
          />

          <FeatureCard
            title="Intelligent QR Codes"
            description="Generate dynamic QR codes that can be updated anytime without reprinting."
            features={[
              "Dynamic QR",
              "Download PNG",
              "Analytics",
              "Logo Upload",
              "Unlimited Scans",
            ]}
          />

        </div>

      </div>

    </section>
  );
};

export default Features;