import { processTelemetry,fetchAllTelemetry } from "../services/telemetry.service.js";

/**
 * Receive telemetry packet
 */
export const receiveTelemetry = async (req, res) => {
  try {
    const telemetryData = req.body;

    const result = await processTelemetry(telemetryData);

    if (!result.success) {
      return res.status(400).json(result);
    }

    return res.status(201).json({
      success: true,
      message: "Telemetry processed successfully.",
      data: result,
    });

  } catch (error) {
    console.error("Telemetry Controller Error:", error.message);

    return res.status(500).json({
      success: false,
      message: "Internal Server Error",
      error: error.message,
    });
  }
};

export const getTelemetry = async (req, res) => {
  try {
    const telemetry = await fetchAllTelemetry();

    return res.status(200).json({
      success: true,
      data: telemetry,
    });
  } catch (error) {
    console.error("Get Telemetry Error:", error.message);

    return res.status(500).json({
      success: false,
      message: "Failed to fetch telemetry",
      error: error.message,
    });
  }
};