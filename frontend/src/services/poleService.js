import api from "../api/axios";

export const getPoles = async () => {
  const response = await api.get("/poles");
  return response.data.data;
};