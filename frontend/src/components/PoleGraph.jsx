import { FiGitBranch } from "react-icons/fi";

function PoleGraph() {
  const poles = [
    { id: "P1", status: "ON" },
    { id: "P2", status: "ON" },
    { id: "P3", status: "OFF" },
    { id: "P4", status: "OFF" },
  ];

  return (
    <div className="panel p-5">
      <div className="flex items-center justify-between gap-4">
        <div>
          <h2 className="text-base font-semibold text-slate-950">
            Pole Network
          </h2>
          <p className="mt-1 text-sm text-slate-500">
            Placeholder topology view for the fault localization graph.
          </p>
        </div>
        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-slate-100 text-slate-600">
          <FiGitBranch className="h-5 w-5" aria-hidden="true" />
        </div>
      </div>

      <div className="mt-6 overflow-hidden rounded-lg border border-slate-200 bg-slate-50 p-5">
        <div className="flex min-h-44 items-center justify-center">
          <div className="flex w-full max-w-3xl items-center justify-between gap-2">
            {poles.map((pole, index) => (
              <div key={pole.id} className="flex flex-1 items-center">
                <div className="flex flex-col items-center gap-2">
                  <div
                    className={[
                      "flex h-12 w-12 items-center justify-center rounded-full border-4 bg-white text-sm font-semibold",
                      pole.status === "ON"
                        ? "border-emerald-500 text-emerald-700"
                        : "border-rose-500 text-rose-700",
                    ].join(" ")}
                  >
                    {pole.id}
                  </div>
                  <span className="text-xs font-medium text-slate-500">
                    {pole.status}
                  </span>
                </div>
                {index < poles.length - 1 ? (
                  <div className="mx-2 h-1 flex-1 rounded-full bg-slate-300" />
                ) : null}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default PoleGraph;
