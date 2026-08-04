import express from "express";
import helmet from "helmet";
import telemetryRoutes from "./routes/telemetry.routes.js";
const app=express();
app.use(helmet());
app.use(express.json());
app.use("/api/telemetry", telemetryRoutes);
app.get("/",(req,res)=>{
    res.send(`app is running`);
})
export default app;
