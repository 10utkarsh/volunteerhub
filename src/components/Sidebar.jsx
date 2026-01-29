import { NavLink } from "react-router-dom";

export default function Sidebar() {
  const user = JSON.parse(localStorage.getItem("user"));
  if (!user) return null;

  const menus = {
    ORGANIZER: [
  { name: "Dashboard", path: "/organizer" },
  { name: "Create Event", path: "/organizer/create" },
  { name: "Applicants", path: "/organizer/applicants" },
  { name: "Attendance", path: "/organizer/attendance" }, // ✅ NEW
],

    VOLUNTEER: [
      { name: "Dashboard", path: "/volunteer" },
      { name: "Available Events", path: "/volunteer/events" },
      { name: "My Events", path: "/volunteer/my-events" },
    ],
  };

  const menu = menus[user.role] || [];

  return (
    <aside className="w-64 min-h-screen bg-slate-900 text-slate-200 flex flex-col">
      {/* App Title */}
      <div className="h-16 flex items-center px-6 border-b border-slate-800">
        <h1 className="text-xl font-bold text-purple-400">
          VolunteerHub
        </h1>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-4 py-6 space-y-2">
        {menu.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            end
            className={({ isActive }) =>
              `block px-4 py-2 rounded-lg text-sm font-medium transition
              ${
                isActive
                  ? "bg-purple-600 text-white shadow"
                  : "text-slate-300 hover:bg-slate-800 hover:text-white"
              }`
            }
          >
            {item.name}
          </NavLink>
        ))}
      </nav>

      {/* Footer (optional) */}
      <div className="px-6 py-4 text-xs text-slate-500 border-t border-slate-800">
        © 2026 VolunteerHub
      </div>
    </aside>
  );
}
