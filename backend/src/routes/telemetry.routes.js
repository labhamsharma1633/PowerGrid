import express from "express";
import { receiveTelemetry,getTelemetry } from "../controllers/telemetry.controller.js";

const router = express.Router();

/**
 * Receive telemetry packet
 * POST /api/telemetry
 */
router.post("/", receiveTelemetry);
router.get("/", getTelemetry);

export default router;