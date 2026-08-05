import { FiActivity, FiBell, FiSearch } from "react-icons/fi";

function Navbar() {
  return (
    <header className="sticky top-0 z-20 border-b border-slate-200 bg-white/95 backdrop-blur">
      <div className="flex min-h-16 items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-sky-700">
            PowerGrid Monitoring
          </p>
          <h1 className="text-lg font-semibold text-slate-950 sm:text-xl">
            Fault Localization Dashboard
          </h1>
        </div>

        <div className="hidden min-w-64 items-center gap-2 rounded-md border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-500 md:flex">
          <FiSearch className="h-4 w-4" aria-hidden="true" />
          <span>Search poles, feeders, incidents</span>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            className="focus-ring rounded-md border border-slate-200 bg-white p-2 text-slate-600 hover:bg-slate-50"
            aria-label="System alerts"
            title="System alerts"
          >
            <FiBell className="h-5 w-5" />
          </button>
          <div className="hidden items-center gap-2 rounded-md border border-emerald-200 bg-emerald-50 px-3 py-2 text-sm font-medium text-emerald-700 sm:flex">
            <FiActivity className="h-4 w-4" aria-hidden="true" />
            Online
          </div>
        </div>
      </div>
    </header>
  );
}

export default Navbar;
