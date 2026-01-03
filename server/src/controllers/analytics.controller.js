import { getUsageStats, getTopEndpoints, getDashboardStats } from "../services/analytics.service.js";

export const usageStats = async (req, res) => {
  const data = await getUsageStats(req.client.api_key);
  res.json(data);
};

export const topEndpoints = async (req, res) => {
  const data = await getTopEndpoints(req.client.api_key);
  res.json(data);
};

export const dashboardStats = async (req, res) => {
  const data = await getDashboardStats(req.client.api_key);
  res.json(data);
};
