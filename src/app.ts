import express from "express";
import ticketsRouter from "./routes/tickets";
import { logger } from "./middleware/logger";

const app = express();

// Middleware
app.use(express.json());
app.use(logger);

// Routes
app.use("/api/tickets", ticketsRouter);

// 404 handler
app.use((req, res) => {
  res.status(404).json({ message: "Resource not found" });
});

export default app;
