import { NavLink } from "react-router-dom";
import {
  FiActivity,
  FiAlertTriangle,
  FiCpu,
  FiGrid,
  FiMap,
  FiRadio,
} from "react-icons/fi";

const links = [
  { label: "Dashboard", icon: FiGrid, to: "/" },
  { label: "Telemetry", icon: FiRadio, to: "/" },
  { label: "Incidents", icon: FiAlertTriangle, to: "/" },
  { label: "Pole Network", icon: FiMap, to: "/" },
];

function Sidebar() {
  return (
    <aside className="fixed inset-y-0 left-0 z-30 hidden w-72 border-r border-slate-200 bg-slate-950 text-white lg:block">
      <div className="flex h-full flex-col">
        <div className="flex h-20 items-center gap-3 border-b border-white/10 px-6">
          <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-sky-500 text-white">
            <FiCpu className="h-6 w-6" aria-hidden="true" />
          </div>
          <div>
            <p className="text-base font-semibold">PowerGrid FLS</p>
            <p className="text-sm text-slate-400">Distribution intelligence</p>
          </div>
        </div>

        <nav className="flex-1 space-y-1 px-4 py-5">
          {links.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.label}
                to={item.to}
                className={({ isActive }) =>
                  [
                    "flex items-center gap-3 rounded-md px-3 py-2.5 text-sm font-medium transition",
                    isActive
                      ? "bg-white text-slate-950"
                      : "text-slate-300 hover:bg-white/10 hover:text-white",
                  ].join(" ")
                }
              >
                <Icon className="h-5 w-5" aria-hidden="true" />
                {item.label}
              </NavLink>
            );
          })}
        </nav>

        <div className="m-4 rounded-lg border border-white/10 bg-white/5 p-4">
          <div className="flex items-center gap-2 text-sm font-semibold">
            <FiActivity className="h-4 w-4 text-emerald-300" />
            Backend API
          </div>
          <p className="mt-2 text-sm leading-6 text-slate-400">
            Connected through the configured Vite API base URL.
          </p>
        </div>
      </div>
    </aside>
  );
}

export default Sidebar;
