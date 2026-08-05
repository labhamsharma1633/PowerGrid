import {
  createTelemetry,
  findLatestByPole,
  getLatestTelemetryForAllPoles,getAllTelemetry
} from "../repositories/telemetry.repository.js";

import { localizeFault } from "../localization/index.js";
import { getAllPoles } from "../repositories/pole.repository.js";
import { handleIncidentCreation } from "./incident.service.js";

export const processTelemetry = async (telemetryData) => {
  try {
    // Check latest telemetry for this pole
    const latestTelemetry = await findLatestByPole(telemetryData.poleId);

    // Duplicate packet
    if (
      latestTelemetry &&
      latestTelemetry.sequenceNumber === telemetryData.sequenceNumber
    ) {
      return {
        success: false,
        message: "Duplicate telemetry packet ignored",
      };
    }

    // Out-of-order packet
    if (
      latestTelemetry &&
      telemetryData.sequenceNumber < latestTelemetry.sequenceNumber
    ) {
      return {
        success: false,
        message: "Out-of-order telemetry packet ignored",
      };
    }

    // Save telemetry
    const savedTelemetry = await createTelemetry(telemetryData);

    // Fetch poles and latest telemetry
    const [poles, telemetryList] = await Promise.all([
      getAllPoles(),
      getLatestTelemetryForAllPoles(),
    ]);

    // Localize fault
    const localizationResult = localizeFault(poles, telemetryList);

    // Create incident only if a valid fault exists
    let incident = null;

    if (
      localizationResult &&
      localizationResult.fault &&
      localizationResult.fault.faultStartPole &&
      localizationResult.fault.faultEndPole
    ) {
      incident = await handleIncidentCreation(localizationResult);
    }

    return {
      success: true,
      telemetry: savedTelemetry,
      localization: localizationResult,
      incident,
    };
  } catch (error) {
    console.error("Error processing telemetry:", error.message);
    throw error;
  }
};
export const fetchAllTelemetry = async () => {
  try {
    return await getAllTelemetry();
  } catch (error) {
    console.error("Error fetching telemetry:", error.message);
    throw error;
  }
};