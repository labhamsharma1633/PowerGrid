import api from "../api/axios";

export const getIncidents = async () => {
  const response = await api.get("/incidents");
  return response.data.data;
};