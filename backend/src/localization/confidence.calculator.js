export const calculateConfidence=(fault)=>{
    if(!fault){
        return 0;
    }
    if(fault.faultStartPole && fault.faultEndPole){
        return 95;
    }
    return 60;
}