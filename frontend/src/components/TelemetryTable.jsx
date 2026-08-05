import EmptyState from "./EmptyState";
import Loading from "./Loading";

const formatDate = (value) => {
  if (!value) return "-";
  return new Intl.DateTimeFormat(undefined, {
    dateStyle: "medium",
    timeStyle: "short",
  }).format(new Date(value));
};

function StatusBadge({ status }) {
  const isOn = status === "ON";
  return (
    <span
      className={[
        "inline-flex rounded-md px-2 py-1 text-xs font-semibold",
        isOn ? "bg-emerald-50 text-emerald-700" : "bg-rose-50 text-rose-700",
      ].join(" ")}
    >
      {status}
    </span>
  );
}

function TelemetryTable({ items, isLoading }) {
  if (isLoading) return <Loading label="Loading telemetry" />;

  if (!items.length) {
    return (
      <EmptyState
        title="No telemetry available"
        message="Submit a telemetry packet or add a backend GET endpoint to populate this table from MongoDB."
      />
    );
  }

  return (
    <div className="overflow-x-auto">
      <table className="min-w-full divide-y divide-slate-200">
        <thead className="bg-slate-50">
          <tr>
            {["Pole", "Status", "Sequence Number", "Timestamp"].map(
              (heading) => (
                <th
                  key={heading}
                  scope="col"
                  className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-slate-500"
                >
                  {heading}
                </th>
              )
            )}
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100 bg-white">
          {items.map((item) => (
            <tr key={`${item.poleId}-${item.sequenceNumber}`}>
              <td className="whitespace-nowrap px-4 py-4 text-sm font-medium text-slate-900">
                {item.poleName || item.poleId}
              </td>
              <td className="whitespace-nowrap px-4 py-4 text-sm">
                <StatusBadge status={item.status} />
              </td>
              <td className="whitespace-nowrap px-4 py-4 text-sm text-slate-600">
                {item.sequenceNumber}
              </td>
              <td className="whitespace-nowrap px-4 py-4 text-sm text-slate-600">
                {formatDate(item.timestamp)}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default TelemetryTable;
