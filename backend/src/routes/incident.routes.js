import express from "express";
import { getIncidents } from "../controllers/incident.controller.js";

const router = express.Router();

router.get("/", getIncidents);

export default router;