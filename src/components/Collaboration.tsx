import {
  FaChartLine,
  FaUsers,
  FaRobot,
} from "react-icons/fa";

const Collaboration = () => {
  return (
    <section className="py-28">

      <div className="container">

        <div className="text-center">

          <span className="uppercase text-sky-500 font-bold tracking-widest">
            Powerful Features
          </span>

          <h2 className="text-5xl font-bold mt-4">
            Track, Analyze & Grow
          </h2>

        </div>

        <div className="grid lg:grid-cols-3 gap-8 mt-16">

          <div className="bg-white rounded-3xl shadow-lg p-8">

            <FaChartLine
              size={45}
              className="text-sky-500"
            />

            <h3 className="text-2xl font-bold mt-6">
              Analytics
            </h3>

            <p className="text-gray-500 mt-4 leading-7">
              Monitor every click with advanced reports,
              visitor devices, browsers and countries.
            </p>

          </div>

          <div className="bg-white rounded-3xl shadow-lg p-8">

            <FaUsers
              size={45}
              className="text-sky-500"
            />

            <h3 className="text-2xl font-bold mt-6">
              Collaboration
            </h3>

            <p className="text-gray-500 mt-4 leading-7">
              Invite teammates, manage workspaces
              and organize projects together.
            </p>

          </div>

          <div className="bg-white rounded-3xl shadow-lg p-8">

            <FaRobot
              size={45}
              className="text-sky-500"
            />

            <h3 className="text-2xl font-bold mt-6">
              Automation
            </h3>

            <p className="text-gray-500 mt-4 leading-7">
              Automate marketing campaigns
              using webhooks, APIs and integrations.
            </p>

          </div>

        </div>

      </div>

    </section>
  );
};

export default Collaboration;