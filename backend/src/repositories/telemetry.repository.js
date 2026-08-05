import Telemetry from "../models/telemetry.model.js";

/**
 * Save a new telemetry record
 */
export const createTelemetry = async (telemetryData) => {
  return await Telemetry.create(telemetryData);
};

/**
 * Get the latest telemetry for a specific pole
 */
export const findLatestByPole = async (poleId) => {
  return await Telemetry.findOne({ poleId })
    .select("status sequenceNumber timestamp receivedAt")
    .sort({ timestamp: -1 })
    .lean();
};

/**
 * Get telemetry history of a pole
 */
export const findTelemetryHistory = async (poleId, limit = 100) => {
  return await Telemetry.find({ poleId })
    .sort({ timestamp: -1 })
    .limit(limit)
    .lean();
};

/**
 * Get latest telemetry for multiple poles
 */
export const findLatestTelemetryForPoles = async (poleIds) => {
  return await Telemetry.find({
    poleId: { $in: poleIds },
  })
    .sort({ timestamp: -1 })
    .lean();
};

/**
 * Update telemetry
 */
export const updateTelemetry = async (id, updateData) => {
  return await Telemetry.findByIdAndUpdate(
    id,
    updateData,
    {
      new: true,
      runValidators: true,
    }
  );
};

/**
 * Delete telemetry
 */
export const deleteTelemetry = async (id) => {
  return await Telemetry.findByIdAndDelete(id);
};
/**
 * Get latest telemetry for all poles
 */
export const getLatestTelemetryForAllPoles = async () => {
  return await Telemetry.aggregate([
    {
      $sort: {
        timestamp: -1,
      },
    },
    {
      $group: {
        _id: "$poleId",
        telemetry: {
          $first: "$$ROOT",
        },
      },
    },
    {
      $replaceRoot: {
        newRoot: "$telemetry",
      },
    },
  ]);
};
export const getAllTelemetry = async () => {
  return await Telemetry.find()
    .sort({ timestamp: -1 })
    .lean();
};