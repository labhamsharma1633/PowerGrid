import {
  FiAlertCircle,
  FiCpu,
  FiRadio,
  FiZap,
} from "react-icons/fi";

const cardConfig = [
  {
    key: "totalTransformers",
    label: "Total Transformers",
    icon: FiZap,
    tone: "bg-sky-50 text-sky-700",
  },
  {
    key: "totalPoles",
    label: "Total Poles",
    icon: FiCpu,
    tone: "bg-indigo-50 text-indigo-700",
  },
  {
    key: "activeIncidents",
    label: "Active Incidents",
    icon: FiAlertCircle,
    tone: "bg-rose-50 text-rose-700",
  },
  {
    key: "latestTelemetry",
    label: "Latest Telemetry",
    icon: FiRadio,
    tone: "bg-emerald-50 text-emerald-700",
  },
];

const formatValue = (key, value) => {
  if (key === "latestTelemetry") {
    return value ? value.status : "No packets";
  }

  return value ?? "Pending API";
};

function SummaryCards({ summary }) {
  return (
    <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {cardConfig.map((card) => {
        const Icon = card.icon;
        return (
          <article key={card.key} className="panel p-5">
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-sm font-medium text-slate-500">
                  {card.label}
                </p>
                <p className="mt-3 text-2xl font-semibold text-slate-950">
                  {formatValue(card.key, summary[card.key])}
                </p>
              </div>
              <div
                className={`flex h-11 w-11 items-center justify-center rounded-lg ${card.tone}`}
              >
                <Icon className="h-5 w-5" aria-hidden="true" />
              </div>
            </div>
          </article>
        );
      })}
    </section>
  );
}

export default SummaryCards;
