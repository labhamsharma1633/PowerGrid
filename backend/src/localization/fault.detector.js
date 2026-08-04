export const detectFaults=(telemetryData)=>{
    let lastOnPole=null;
    for(const telemetry of telemetryData){
        if(telemetry.status==="ON"){
            lastOnPole=telemetry;
            continue;
        }
        if(telemetry.status==="OFF"){
            return{
                faultStartPole:lastOnPole ? lastOnPole.poleId:null,
                faultEndPole:telemetry.poleId,
            }
        }
        return null;
    }
}