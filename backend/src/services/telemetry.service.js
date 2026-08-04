import {createTelemetry,findLatestByPole,getLatestTelemetryForAllPoles} from "../repositories/telemetry.repository.js";
import { localizeFault } from "../localization/index.js";
import { getAllPoles } from "../repositories/pole.repository.js";
import { handleIncidentCreation } from "./incident.service.js";
export const processTelemetry=async(telemetryData)=>{
    try{

        const latestTelemetry=await findLatestByPole(telemetryData.poleId);
        if(latestTelemetry && latestTelemetry.sequenceNumber===telemetryData.sequenceNumber){
            return{
                success:false,
                message:"Duplicate telemetry packet ignored",
            }
        }
        if(latestTelemetry && telemetryData.sequenceNumber<latestTelemetry.sequenceNumber){
            return{
                success:false,
                message:"Out-of-order telemetry packet ignored",
            }
        }
        const savedTelemetry=await createTelemetry(telemetryData);
        const [poles, telemetryList] = await Promise.all([
    getAllPoles(),
    getLatestTelemetryForAllPoles(),
]);
        
        const localizationResult=localizeFault(poles,telemetryList);
        const incident = await handleIncidentCreation(
    localizationResult
);
        return{
            success:true,
            telemetry:savedTelemetry,
            localization:localizationResult,
            incident,
        }
    }
    catch(error){
        console.error("Error processing telemetry:",error.message);
        throw error;
    }

}