import {buildPoleGraph} from './graph.builder.js'
import {detectFault} from './fault.detector.js'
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

