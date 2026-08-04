import { createIncident } from "../repositories/incident.repository.js";

export const handleIncidentCreation = async (localizationResult) => {
  try {
    const { fault, confidence } = localizationResult;

    // No fault detected
    if (!fault) {
      return null;
    }

    // Ignore low-confidence detections
    if (confidence < 50) {
      return null;
    }

    const incidentData = {
      title: `Fault detected between poles`,
      faultStartPole: fault.faultStartPole,
      faultEndPole: fault.faultEndPole,
      confidence,
      status: "DETECTED",
    };

    const incident = await createIncident(incidentData);

    return incident;
  } catch (error) {
    console.error("Incident Service Error:", error.message);
    throw error;
  }
};