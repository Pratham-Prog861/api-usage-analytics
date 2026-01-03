const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';

class ApiService {
    constructor() {
        this.baseURL = API_BASE_URL;
        this.apiKey = localStorage.getItem('api_key') || '';
    }

    setApiKey(key) {
        this.apiKey = key;
        localStorage.setItem('api_key', key);
    }

    getApiKey() {
        return this.apiKey;
    }

    async request(endpoint, options = {}) {
        const url = `${this.baseURL}${endpoint}`;
        const headers = {
            'Content-Type': 'application/json',
            ...(this.apiKey && { 'x-api-key': this.apiKey }),
            ...options.headers,
        };

        try {
            const response = await fetch(url, {
                ...options,
                headers,
            });

            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }

            return await response.json();
        } catch (error) {
            console.error('API request failed:', error);
            throw error;
        }
    }

    async getClients() {
        return this.request('/clients');
    }

    async createClient(data) {
        return this.request('/clients', {
            method: 'POST',
            body: JSON.stringify(data),
        });
    }

    async getUsageStats(timeRange = '7d') {
        return this.request(`/analytics/usage?range=${timeRange}`);
    }

    async getTopEndpoints() {
        return this.request('/analytics/top-endpoints');
    }

    async getDashboardStats() {
        return this.request('/analytics/dashboard-stats');
    }

    async getDetailedAnalytics(clientId, startDate, endDate) {
        const params = new URLSearchParams({
            ...(clientId && { clientId }),
            ...(startDate && { startDate }),
            ...(endDate && { endDate }),
        });
        return this.request(`/analytics/detailed?${params}`);
    }
}

export const apiService = new ApiService();
