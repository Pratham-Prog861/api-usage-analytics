import axios from "axios";

const API_BASE_URL = "http://localhost:5000";

const api = axios.create({
    baseURL: API_BASE_URL,
});

export const getClients = async () => {
    const response = await api.get("/clients");
    return response.data;
};

export const createClient = async (name, rateLimit) => {
    const response = await api.post("/clients", { name, rate_limit: rateLimit });
    return response.data;
};

export const getDashboardStats = async (apiKey) => {
    const response = await api.get("/analytics/dashboard-stats", {
        headers: {
            "x-api-key": apiKey,
        },
    });
    return response.data;
};

export const getUsageStats = async (apiKey) => {
    const response = await api.get("/analytics/usage", {
        headers: {
            "x-api-key": apiKey,
        },
    });
    return response.data;
};

export const getTopEndpoints = async (apiKey) => {
    const response = await api.get("/analytics/top-endpoints", {
        headers: {
            "x-api-key": apiKey,
        },
    });
    return response.data;
};

export default api;
