import Pole from "../models/pole.model.js";
import "../models/transformer.model.js";
export const getAllPoles = async () => {
  return await Pole.find()
    .populate("transformerId", "name")
    .populate("parentPoleId", "name")
    .lean();
};