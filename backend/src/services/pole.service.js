import { getAllPoles } from "../repositories/pole.repository.js";

export const fetchAllPoles = async () => {
  try {
    return await getAllPoles();
  } catch (error) {
    console.error("Error fetching poles:", error.message);
    throw error;
  }
};