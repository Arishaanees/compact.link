const menus = [
  "Introduction",
  "Authentication",
  "Account",
  "Links",
  "QR Codes",
  "Bio Pages",
  "Campaigns",
  "Channels",
  "Pixels",
  "Domains",
  "Analytics",
];

const Sidebar = () => {
  return (
    <aside className="sticky top-16 h-[calc(100vh-64px)] overflow-y-auto border-r bg-white">

      <div className="p-6">

        {menus.map((item) => (

          <a
            href="#"
            key={item}
            className="block rounded-md px-3 py-2 text-sm text-gray-700 hover:bg-blue-50 hover:text-blue-600"
          >
            {item}
          </a>

        ))}

      </div>

    </aside>
  );
};

export default Sidebar;