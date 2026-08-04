export const buildPoleGraph=(poles)=>{
    const graph=new Map();
    poles.forEach((pole)=>{
        const graph=new Map();
        poles.forEach((pole)=>{
            graph.set(pole._id.toString(),[]);
        })
        poles.forEach((pole)=>{
            if(pole.parentPoleId){
                graph.get(pole.parentPoleId.toString()).push(pole._id.toString());
            }
        })
    })
    return graph;
}