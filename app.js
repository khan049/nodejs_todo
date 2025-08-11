import express from "express";
import userRoutes from "./routes/user.js";
import taskRouter from "./routes/task.js";
import { config } from "dotenv";
import cookieParser from "cookie-parser";
import { errorMiddleware } from "./middlewares/error.js";
import cors from "cors";

// Initialize express app
export const app = express();

config({
  path: "./config/.env",
});

// using middlewares
app.use(express.json());
app.use(cookieParser());
app.use(
  cors({
    origin: [process.env.FRONTEND_URL],
    methods: ["GET", "POST", "PUT", "DELETE"],
    credentials: true,
  })
);

// using routes
app.use("/api/v1/users", userRoutes);
app.use("/api/v1/task", taskRouter);

app.get("/", (req, res) => {
  res.send("Hello World!");
});

// using Error Middleware
app.use(errorMiddleware);
