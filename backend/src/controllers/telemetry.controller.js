import { processTelemetry } from "../services/telemetry.service.js";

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