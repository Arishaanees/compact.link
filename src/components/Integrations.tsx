import {
  FaSlack,
  FaDiscord,
  FaGoogle,
  FaGithub,
  FaFacebook,
  FaWordpress,
  FaStripe,
  FaShopify,
} from "react-icons/fa";

const integrations = [
  { icon: <FaGoogle size={42} />, name: "Google" },
  { icon: <FaSlack size={42} />, name: "Slack" },
  { icon: <FaDiscord size={42} />, name: "Discord" },
  { icon: <FaGithub size={42} />, name: "Github" },
  { icon: <FaFacebook size={42} />, name: "Facebook" },
  { icon: <FaWordpress size={42} />, name: "WordPress" },
  { icon: <FaStripe size={42} />, name: "Stripe" },
  { icon: <FaShopify size={42} />, name: "Shopify" },
];

const Integrations = () => {
  return (
    <section className="py-28 bg-gray-50">
      <div className="container">

        <div className="text-center">

          <span className="uppercase tracking-widest text-sky-500 font-bold">
            Integrations
          </span>

          <h2 className="text-5xl font-bold mt-4">
            Connect with your favorite tools
          </h2>

          <p className="mt-6 text-gray-500 max-w-3xl mx-auto">
            Easily integrate CompactLink with the platforms
            you already use every day.
          </p>

        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-16">

          {integrations.map((item) => (
            <div
              key={item.name}
              className="bg-white rounded-2xl shadow-lg p-10 flex flex-col items-center hover:-translate-y-2 duration-300"
            >
              {item.icon}
              <h3 className="mt-4 font-semibold">{item.name}</h3>
            </div>
          ))}

        </div>

      </div>
    </section>
  );
};

export default Integrations;