import express from "express";
import { usageStats, topEndpoints, dashboardStats } from "../controllers/analytics.controller.js";
import { verifyApiKey } from "../middlewares/apiKey.middleware.js";

const router = express.Router();

router.use(verifyApiKey);
router.get("/usage", usageStats);
router.get("/top-endpoints", topEndpoints);
router.get("/dashboard-stats", dashboardStats);

export default router;
