import {buildPoleGraph} from './graph.builder.js'
import {detectFault} from './fault.detector.js'
import { calculateConfidence } from "./confidence.calculator.js";
export const localizeFault=(poles,telemetryData)=>{
    const graph=buildPoleGraph(poles);
    const fault=detectFault(telemetryData);
    const confidence=calculateConfidence(fault);
    return{
        graph,
        fault,
        confidence,
    }


}

