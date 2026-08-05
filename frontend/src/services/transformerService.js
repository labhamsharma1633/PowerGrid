import api from "../api/axios";

export const getTransformers = async () => {
  const response = await api.get("/transformers");
  return response.data.data;
};