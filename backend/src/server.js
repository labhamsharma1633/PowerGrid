import http from "http";
import dotenv from "dotenv";
import app from "./app.js";
import { connectDB } from "./config/db.js";
dotenv.config();
const startServer=async()=>{
    try{
        await connectDB();
        const server=http.createServer(app);
        server.listen(process.env.PORT,()=>{
            console.log(`Server is running on port ${process.env.PORT}`);
        })

    }
    catch(error){
        console.log("Failed to start server: ",error.message);
        process.exit(1);
    }

}
startServer();