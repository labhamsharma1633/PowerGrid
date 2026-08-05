import { fetchAllTransformers } from "../services/transformer.service.js";

export const getTransformers = async (req, res) => {
  try {
    const transformers = await fetchAllTransformers();

    return res.status(200).json({
      success: true,
      data: transformers,
    });
  } catch (error) {
    console.error("Transformer Controller Error:", error.message);

    return res.status(500).json({
      success: false,
      message: "Failed to fetch transformers",
      error: error.message,
    });
  }
};