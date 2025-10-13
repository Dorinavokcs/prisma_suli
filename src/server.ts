import express from "express";
import cors from "cors";
import dotenv from "dotenv/config";
import router from "./router.js";
import { reqLogger } from "./middleware/logger.js";

const PORT = process.env.PORT ?? 8000;
// console.log(".env PORT: ",process.env.PORT);
// console.log("A global tartalma: ************",global)

const server = express();
server.use(cors());
server.use(express.json());
server.use("/api", router);
server.use("/api", reqLogger, router)


server.listen(PORT, () => console.log("Server is running in localhost:8000"));