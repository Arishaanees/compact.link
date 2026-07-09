import { useEffect, useState } from "react";

const menus = [
  { id: "introduction", title: "Introduction" },
  { id: "authentication", title: "Authentication" },
  { id: "account", title: "Account" },
  { id: "links", title: "Links" },
  { id: "qrcodes", title: "QR Codes" },
  { id: "biopages", title: "Bio Pages" },
  { id: "campaigns", title: "Campaigns" },
  { id: "channels", title: "Channels" },
  { id: "pixels", title: "Pixels" },
  { id: "domains", title: "Domains" },
  { id: "analytics", title: "Analytics" },
];

export default function DeveloperSidebar() {
  const [active, setActive] = useState("introduction");

  useEffect(() => {
    const sections = document.querySelectorAll("section[id]");

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActive(entry.target.id);
          }
        });
      },
      {
        root: null,
        rootMargin: "-120px 0px -50% 0px",
        threshold: 0,
      }
    );

    sections.forEach((section) => observer.observe(section));

    return () => observer.disconnect();
  }, []);

  return (
    <aside className="sticky top-20 h-[calc(100vh-80px)] overflow-y-auto border-r border-gray-200 bg-white">
      <div className="p-6">
        <h3 className="mb-4 text-xs font-semibold uppercase tracking-wider text-gray-400">
          Documentation
        </h3>

        <nav className="space-y-1">
          {menus.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className={`block rounded-lg px-4 py-2 text-sm font-medium transition-all duration-200 ${
                active === item.id
                  ? "bg-sky-100 text-sky-600"
                  : "text-gray-600 hover:bg-sky-50 hover:text-sky-500"
              }`}
            >
              {item.title}
            </a>
          ))}
        </nav>
      </div>
    </aside>
  );
}