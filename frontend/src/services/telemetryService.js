import api from "../api/axios";

/**
 * POST /api/telemetry
 */
export const submitTelemetry = async (payload) => {
  const response = await api.post("/telemetry", payload);
  return response.data;
};

/**
 * GET /api/telemetry
 */
export const getTelemetry = async () => {
  const response = await api.get("/telemetry");
  return response.data.data;
};