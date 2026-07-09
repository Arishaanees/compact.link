import {
  FaAndroid,
  FaApple,
  FaChrome,
  FaFirefox,
  FaInstagram,
  FaFacebook,
  FaYoutube,
  FaSpotify,
} from "react-icons/fa";

const apps = [
  { icon: <FaAndroid size={28} />, name: "Android" },
  { icon: <FaApple size={28} />, name: "Apple" },
  { icon: <FaChrome size={28} />, name: "Chrome" },
  { icon: <FaFirefox size={28} />, name: "Firefox" },
  { icon: <FaInstagram size={28} />, name: "Instagram" },
  { icon: <FaFacebook size={28} />, name: "Facebook" },
  { icon: <FaYoutube size={28} />, name: "Youtube" },
  { icon: <FaSpotify size={28} />, name: "Spotify" },
];

const DeepLinking = () => {
  return (
    <section className="py-28 bg-gray-50">
      <div className="container grid lg:grid-cols-2 gap-20 items-center">

        <div>

          <span className="uppercase tracking-widest text-sky-500 font-bold">
            Deep Linking
          </span>

          <h2 className="text-5xl font-bold mt-5 leading-tight">
            Intelligent
            <br />
            Deep Linking
          </h2>

          <p className="mt-8 text-gray-500 leading-8">
            Send users directly to the correct mobile app or website
            automatically based on their device.
          </p>

          <ul className="space-y-4 mt-8">

            <li>✔ iOS & Android Support</li>

            <li>✔ App Store Redirect</li>

            <li>✔ Fallback URLs</li>

            <li>✔ Device Detection</li>

          </ul>

          <button className="mt-10 bg-sky-500 text-white px-8 py-4 rounded-lg">
            Learn More
          </button>

        </div>

        <div className="bg-white rounded-3xl shadow-xl p-10">

          <div className="grid grid-cols-4 gap-6">

            {apps.map((app) => (

              <div
                key={app.name}
                className="bg-gray-100 rounded-2xl h-24 flex flex-col items-center justify-center hover:bg-sky-500 hover:text-white duration-300"
              >
                {app.icon}

                <span className="text-xs mt-2">
                  {app.name}
                </span>

              </div>

            ))}

          </div>

        </div>

      </div>
    </section>
  );
};

export default DeepLinking;