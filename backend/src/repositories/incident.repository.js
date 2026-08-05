import Incident from "../models/incident.model.js";

/**
 * Create a new incident
 */
export const createIncident = async (incidentData) => {
  return await Incident.create(incidentData);
};

/**
 * Get incident by ID
 */
export const getIncidentById = async (incidentId) => {
  return await Incident.findById(incidentId).lean();
};

/**
 * Get all incidents
 */
export const getAllIncidents = async () => {
  return await Incident.find()
    .populate("faultStartPole", "name")
    .populate("faultEndPole", "name")
    .sort({ createdAt: -1 })
    .lean();
};

/**
 * Get all active incidents
 */
export const getActiveIncidents = async () => {
  return await Incident.find({
    status: {
      $in: [
        "DETECTED",
        "ACKNOWLEDGED",
        "CREW_ASSIGNED",
      ],
    },
  })
    .sort({ createdAt: -1 })
    .lean();
};

/**
 * Update incident
 */
export const updateIncident = async (incidentId, updateData) => {
  return await Incident.findByIdAndUpdate(
    incidentId,
    updateData,
    {
      new: true,
      runValidators: true,
    }
  );
};

/**
 * Delete incident
 */
export const deleteIncident = async (incidentId) => {
  return await Incident.findByIdAndDelete(incidentId);
};