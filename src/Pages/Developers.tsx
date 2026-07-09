import DocsLayout from "../layouts/DocsLayout";

const Developers = () => {
  return (
    <DocsLayout>

      <h1 className="text-5xl font-bold">
        Developer API
      </h1>

      <p className="mt-5 text-gray-600 max-w-3xl">

        Build integrations using the Compact.Link REST API.

      </p>

      <div className="mt-10 rounded-xl border bg-white p-8">

        <h2 className="text-2xl font-semibold">
          Introduction
        </h2>

        <p className="mt-4 text-gray-600 leading-8">

          Welcome to the Compact.Link API documentation.

        </p>

      </div>

    </DocsLayout>
  );
};

export default Developers;