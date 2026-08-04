import Pole from "../models/pole.model.js";
export const getAllPoles=async()=>{
    return await Pole.find().select("name parentPoleId transformerId location").lean();
}