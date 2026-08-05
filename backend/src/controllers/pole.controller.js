import { fetchAllPoles } from "../services/pole.service.js";

export const getPoles = async (req, res) => {
  try {
    const poles = await fetchAllPoles();

    return res.status(200).json({
      success: true,
      data: poles,
    });
  } catch (error) {
    console.error("Pole Controller Error:", error.message);

    return res.status(500).json({
      success: false,
      message: "Failed to fetch poles",
      error: error.message,
    });
  }
};