import express from "express";
import cors from "cors";
import apiClientRoutes from "./routes/apiClient.routes.js";
import analyticsRoutes from "./routes/analytics.routes.js";
import { trackRequest } from "./middlewares/track.middleware.js";
import { verifyApiKey } from "./middlewares/apiKey.middleware.js";
import { rateLimiter } from "./middlewares/rateLimit.middleware.js";

const app = express();

app.use(cors());
app.use(express.json());

app.use("/clients", apiClientRoutes);

app.use(
  "/track",
  verifyApiKey,
  rateLimiter,
  trackRequest,
  (req, res) => res.json({ success: true })
);

app.use("/analytics", analyticsRoutes);

export default app;
