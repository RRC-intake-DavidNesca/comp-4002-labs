import express from "express";
import type { Express } from "express";
import morgan from "morgan";
import cors from "cors";
import dotenv from "dotenv";
import { clerkMiddleware } from "@clerk/express";

import corsOptions from "../config/cors";
import employeeRoutes from "./api/v1/routes/employeeRoutes";
import roleRoutes from "./api/v1/routes/roleRoutes";
import errorHandler from "./api/v1/middleware/errorHandler";

const app: Express = express();

dotenv.config();

app.use(morgan("combined"));
app.use(express.json());
app.use(cors(corsOptions));
app.use(clerkMiddleware());

app.use("/api/v1", employeeRoutes);
app.use("/api/v1", roleRoutes);

app.use(errorHandler);

export default app;
