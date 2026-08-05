import express from "express";
import cors from "cors";
import helmet from "helmet";
import telemetryRoutes from "./routes/telemetry.routes.js";
import poleRoutes from "./routes/pole.routes.js";
import incidentRoutes from "./routes/incident.routes.js";
import transformerRoutes from "./routes/transformer.routes.js";
const app=express();
app.use(
  cors({
    origin: [
      "http://localhost:5173",
      "http://127.0.0.1:5173",
    ],
    credentials: true,
  })
);
app.use(helmet());
app.use(express.json());
app.use("/api/telemetry", telemetryRoutes);
app.use("/api/poles", poleRoutes);
app.use("/api/transformers", transformerRoutes);
app.use("/api/incidents", incidentRoutes);
app.get("/",(req,res)=>{
    res.send(`app is running`);
})
export default app;
