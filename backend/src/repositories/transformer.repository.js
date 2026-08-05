import Transformer from "../models/transformer.model.js";

export const getAllTransformers = async () => {
  return await Transformer.find().lean();
};