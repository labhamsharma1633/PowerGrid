import EmptyState from "./EmptyState";
import Loading from "./Loading";

function IncidentTable({ items, isLoading }) {
  if (isLoading) return <Loading label="Loading incidents" />;

  if (!items.length) {
    return (
      <EmptyState
        title="No incidents found"
        message="Incident history will appear here when a backend incident read endpoint is available."
      />
    );
  }

  return (
    <div className="overflow-x-auto">
      <table className="min-w-full divide-y divide-slate-200">
        <thead className="bg-slate-50">
          <tr>
            {[
              "Title",
              "Fault Start Pole",
              "Fault End Pole",
              "Confidence",
              "Status",
            ].map((heading) => (
              <th
                key={heading}
                scope="col"
                className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-slate-500"
              >
                {heading}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100 bg-white">
          {items.map((incident) => (
            <tr key={incident._id || incident.title}>
              <td className="px-4 py-4 text-sm font-medium text-slate-900">
                {incident.title}
              </td>
              <td className="px-4 py-4 text-sm text-slate-600">
                {incident.faultStartPole?.name || incident.faultStartPole}
              </td>
              <td className="px-4 py-4 text-sm text-slate-600">
                {incident.faultEndPole?.name || incident.faultEndPole}
              </td>
              <td className="px-4 py-4 text-sm text-slate-600">
                {incident.confidence}%
              </td>
              <td className="px-4 py-4 text-sm">
                <span className="inline-flex rounded-md bg-amber-50 px-2 py-1 text-xs font-semibold text-amber-700">
                  {incident.status}
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default IncidentTable;
