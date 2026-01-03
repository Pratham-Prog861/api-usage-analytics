import { useEffect, useState } from "react";
import {
  Activity,
  Users,
  AlertCircle,
  CheckCircle,
  Loader2,
} from "lucide-react";
import { StatsCard } from "@/components/analytics/StatsCard";
import { UsageChart } from "@/components/analytics/UsageChart";
import { getClients, getDashboardStats } from "@/services/api";
import { Skeleton } from "@/components/ui/skeleton";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";

export default function Dashboard() {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const clients = await getClients();

        if (clients.length === 0) {
          setError("No API clients found. Please create a client first.");
          setLoading(false);
          return;
        }

        const data = await getDashboardStats(clients[0].api_key);
        setStats(data);
        setError(null);
      } catch (err) {
        console.error("Failed to fetch dashboard stats:", err);
        setError(
          "Failed to connect to the backend. Please ensure the server and database are running."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  if (loading) {
    return (
      <div className="space-y-6">
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {[1, 2, 3, 4].map((i) => (
            <Skeleton key={i} className="h-[120px] w-full rounded-xl" />
          ))}
        </div>
        <Skeleton className="h-[400px] w-full rounded-xl" />
      </div>
    );
  }

  if (error) {
    return (
      <Alert variant="destructive">
        <AlertCircle className="h-4 w-4" />
        <AlertTitle>Error</AlertTitle>
        <AlertDescription>{error}</AlertDescription>
      </Alert>
    );
  }

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <StatsCard
          title="Total Requests"
          value={stats?.totalRequests?.toLocaleString() || "0"}
          description={stats?.totalRequestsChange}
          icon={Activity}
        />
        <StatsCard
          title="Active Clients"
          value={stats?.activeClients || "0"}
          description={stats?.activeClientsChange}
          icon={Users}
        />
        <StatsCard
          title="Success Rate"
          value={`${stats?.successRate || "0"}%`}
          description={stats?.successRateChange}
          icon={CheckCircle}
        />
        <StatsCard
          title="Errors"
          value={stats?.errors || "0"}
          description={stats?.errorsChange}
          icon={AlertCircle}
        />
      </div>

      <div className="grid gap-4 md:grid-cols-1 lg:grid-cols-7">
        <div className="col-span-4 lg:col-span-7">
          <UsageChart data={stats?.chartData || []} />
        </div>
      </div>
    </div>
  );
}
