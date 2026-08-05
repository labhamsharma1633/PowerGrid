import { fetchAllIncidents } from "../services/incident.service.js";

export const getIncidents = async (req, res) => {
  try {
    const incidents = await fetchAllIncidents();

    return res.status(200).json({
      success: true,
      data: incidents,
    });
  } catch (error) {
    console.error("Incident Controller Error:", error.message);

    return res.status(500).json({
      success: false,
      message: "Failed to fetch incidents",
      error: error.message,
    });
  }
};