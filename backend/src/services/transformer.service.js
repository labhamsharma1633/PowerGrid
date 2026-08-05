import { getAllTransformers } from "../repositories/transformer.repository.js";

export const fetchAllTransformers = async () => {
  try {
    return await getAllTransformers();
  } catch (error) {
    console.error("Error fetching transformers:", error.message);
    throw error;
  }
};