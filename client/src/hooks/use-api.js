import { useState, useEffect } from 'react';
import { apiService } from '@/lib/api';

export function useAnalytics(timeRange = '7d') {
    const [data, setData] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchData = async () => {
            try {
                setLoading(true);
                const result = await apiService.getUsageStats(timeRange);
                setData(result);
                setError(null);
            } catch (err) {
                setError(err.message);
            } finally {
                setLoading(false);
            }
        };

        fetchData();
    }, [timeRange]);

    return { data, loading, error };
}

export function useClients() {
    const [clients, setClients] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    const fetchClients = async () => {
        try {
            setLoading(true);
            const result = await apiService.getClients();
            setClients(result);
            setError(null);
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchClients();
    }, []);

    const createClient = async (clientData) => {
        try {
            const newClient = await apiService.createClient(clientData);
            setClients([...clients, newClient]);
            return newClient;
        } catch (err) {
            setError(err.message);
            throw err;
        }
    };

    return { clients, loading, error, refetch: fetchClients, createClient };
}

export function useDashboard() {
    const [stats, setStats] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchStats = async () => {
            try {
                setLoading(true);
                const result = await apiService.getDashboardStats();
                setStats(result);
                setError(null);
            } catch (err) {
                setError(err.message);
            } finally {
                setLoading(false);
            }
        };

        fetchStats();
    }, []);

    return { stats, loading, error };
}
