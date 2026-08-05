import { useEffect, useMemo, useState } from "react";
import { FiSend } from "react-icons/fi";

import IncidentTable from "../components/IncidentTable";
import PoleGraph from "../components/PoleGraph";
import SummaryCards from "../components/SummaryCards";
import TelemetryTable from "../components/TelemetryTable";

import { useTelemetrySubmit } from "../hooks/useTelemetrySubmit";

import {
  fetchDashboardData,
  buildDashboardSnapshot,
} from "../services/dashboardService";

const initialFormState = {
  poleId: "",
  status: "ON",
  sequenceNumber: "",
};

function Dashboard() {
  const [telemetryItems, setTelemetryItems] = useState([]);
  const [incidents, setIncidents] = useState([]);
  const [poles, setPoles] = useState([]);
  const [transformers, setTransformers] = useState([]);
  const [loading, setLoading] = useState(true);

  const [formData, setFormData] = useState(initialFormState);

  const { submit, isSubmitting, error, setError } = useTelemetrySubmit();

  useEffect(() => {
    loadDashboard();
  }, []);

  const loadDashboard = async () => {
    try {
      const data = await fetchDashboardData();

      setTelemetryItems(data.telemetry);
      setIncidents(data.incidents);
      setPoles(data.poles);
      setTransformers(data.transformers);
    } catch (error) {
      console.error("Dashboard Error:", error.message);
    } finally {
      setLoading(false);
    }
  };

  const summary = useMemo(
    () =>
      buildDashboardSnapshot({
        telemetry: telemetryItems,
        poles,
        incidents,
        transformers,
      }),
    [telemetryItems, poles, incidents, transformers]
  );

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((current) => ({
      ...current,
      [name]: value,
    }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    const payload = {
      poleId: formData.poleId.trim(),
      status: formData.status,
      sequenceNumber: Number(formData.sequenceNumber),
      timestamp: new Date().toISOString(),
    };

    await submit(payload);

    await loadDashboard();

    setFormData(initialFormState);
  };

  return (
    <div className="space-y-6">
      <section className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-sm font-medium text-slate-500">
            Real-time distribution grid operations
          </p>

          <h2 className="mt-1 text-2xl font-semibold text-slate-950">
            PowerGrid Fault Localization Dashboard
          </h2>
        </div>

        <p className="max-w-xl text-sm leading-6 text-slate-500">
          Monitoring summary reflects live backend telemetry and incident data.
        </p>
      </section>

      <SummaryCards summary={summary} />

      <PoleGraph poles={poles} />

      <section className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_24rem]">
        <div className="panel overflow-hidden">
          <div className="border-b border-slate-200 px-5 py-4">
            <h2 className="text-base font-semibold text-slate-950">
              Latest Telemetry
            </h2>
          </div>

          <TelemetryTable
            items={telemetryItems}
            isLoading={loading}
          />
        </div>

        <form className="panel p-5" onSubmit={handleSubmit}>
          <h2 className="text-base font-semibold text-slate-950">
            Send Telemetry
          </h2>

          <p className="mt-1 text-sm leading-6 text-slate-500">
            Posts a packet to the backend telemetry endpoint.
          </p>

          {error && (
            <div className="mt-4 rounded-md border border-rose-200 bg-rose-50 px-3 py-2 text-sm text-rose-700">
              {error}
            </div>
          )}

          <div className="mt-5 space-y-4">
            <label className="block">
              <span className="text-sm font-medium text-slate-700">
                Pole ID
              </span>

              <input
                className="focus-ring mt-1 w-full rounded-md border border-slate-300 px-3 py-2 text-sm"
                name="poleId"
                value={formData.poleId}
                onChange={handleChange}
                onFocus={() => setError("")}
                placeholder="MongoDB Pole ObjectId"
                required
              />
            </label>

            <label className="block">
              <span className="text-sm font-medium text-slate-700">
                Status
              </span>

              <select
                className="focus-ring mt-1 w-full rounded-md border border-slate-300 px-3 py-2 text-sm"
                name="status"
                value={formData.status}
                onChange={handleChange}
              >
                <option value="ON">ON</option>
                <option value="OFF">OFF</option>
              </select>
            </label>

            <label className="block">
              <span className="text-sm font-medium text-slate-700">
                Sequence Number
              </span>

              <input
                className="focus-ring mt-1 w-full rounded-md border border-slate-300 px-3 py-2 text-sm"
                type="number"
                min="0"
                name="sequenceNumber"
                value={formData.sequenceNumber}
                onChange={handleChange}
                required
              />
            </label>
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="focus-ring mt-5 inline-flex w-full items-center justify-center gap-2 rounded-md bg-slate-950 px-4 py-2.5 text-sm font-semibold text-white hover:bg-slate-800 disabled:cursor-not-allowed disabled:bg-slate-400"
          >
            <FiSend className="h-4 w-4" />

            {isSubmitting ? "Sending..." : "Submit Packet"}
          </button>
        </form>
      </section>

      <section className="panel overflow-hidden">
        <div className="border-b border-slate-200 px-5 py-4">
          <h2 className="text-base font-semibold text-slate-950">
            Incident Table
          </h2>
        </div>

        <IncidentTable
          items={incidents}
          isLoading={loading}
        />
      </section>
    </div>
  );
}

export default Dashboard;