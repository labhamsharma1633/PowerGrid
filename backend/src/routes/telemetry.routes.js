import express from "express";
import { receiveTelemetry } from "../controllers/telemetry.controller.js";

const router = express.Router();

/**
 * Receive telemetry packet
 * POST /api/telemetry
 */
router.post("/", receiveTelemetry);

export default router;