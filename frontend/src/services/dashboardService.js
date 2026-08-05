import { getTelemetry } from "./telemetryService";
import { getPoles } from "./poleService";
import { getIncidents } from "./incidentService";
import { getTransformers } from "./transformerService";

export const fetchDashboardData = async () => {
  const [telemetry, poles, incidents, transformers] = await Promise.all([
    getTelemetry(),
    getPoles(),
    getIncidents(),
    getTransformers(),
  ]);

  return {
    telemetry,
    poles,
    incidents,
    transformers,
  };
};

export const buildDashboardSnapshot = ({
  telemetry,
  poles,
  incidents,
  transformers,
}) => ({
  totalTransformers: transformers.length,
  totalPoles: poles.length,
  activeIncidents: incidents.filter(
    (incident) => incident.status !== "CLOSED"
  ).length,
  latestTelemetry: telemetry.length ? telemetry[0] : null,
});