import express from "express";
import { getPoles } from "../controllers/pole.controller.js";

const router = express.Router();

router.get("/", getPoles);

export default router;