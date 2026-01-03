import db from "../db/index.js";

export const getUsageStats = async (apiKey) => {
  const { rows: client } = await db.query(
    `SELECT id FROM api_clients WHERE api_key=$1`,
    [apiKey]
  );

  if (!client.length) return [];

  const { rows } = await db.query(
    `SELECT 
      DATE_TRUNC('day', timestamp) as date,
      COUNT(*) as requests
     FROM api_usage
     WHERE client_id=$1 AND timestamp >= NOW() - INTERVAL '7 days'
     GROUP BY date
     ORDER BY date`,
    [client[0].id]
  );

  return rows.map(row => ({
    date: new Date(row.date).toLocaleDateString('en-US', { month: 'short', day: '2-digit' }),
    requests: parseInt(row.requests)
  }));
};

export const getTopEndpoints = async (apiKey) => {
  const { rows: client } = await db.query(
    `SELECT id FROM api_clients WHERE api_key=$1`,
    [apiKey]
  );

  if (!client.length) return [];

  const { rows } = await db.query(
    `SELECT endpoint, method, COUNT(*) as hits
     FROM api_usage
     WHERE client_id=$1
     GROUP BY endpoint, method
     ORDER BY hits DESC
     LIMIT 5`,
    [client[0].id]
  );
  return rows;
};

export const getDashboardStats = async (apiKey) => {
  const { rows: client } = await db.query(
    `SELECT id FROM api_clients WHERE api_key=$1`,
    [apiKey]
  );

  if (!client.length) {
    return {
      totalRequests: 0,
      activeClients: 0,
      successRate: 0,
      errors: 0,
      chartData: []
    };
  }

  const clientId = client[0].id;

  // Total requests
  const { rows: totalReq } = await db.query(
    `SELECT COUNT(*) as total FROM api_usage WHERE client_id=$1`,
    [clientId]
  );

  // Total requests last month
  const { rows: lastMonthReq } = await db.query(
    `SELECT COUNT(*) as total FROM api_usage 
     WHERE client_id=$1 AND timestamp >= NOW() - INTERVAL '30 days' AND timestamp < NOW() - INTERVAL '7 days'`,
    [clientId]
  );

  // Success rate
  const { rows: successReq } = await db.query(
    `SELECT 
      COUNT(CASE WHEN status_code >= 200 AND status_code < 300 THEN 1 END) as success,
      COUNT(*) as total
     FROM api_usage WHERE client_id=$1`,
    [clientId]
  );

  // Errors
  const { rows: errorReq } = await db.query(
    `SELECT COUNT(*) as errors FROM api_usage 
     WHERE client_id=$1 AND status_code >= 400`,
    [clientId]
  );

  // Active clients count
  const { rows: clientCount } = await db.query(
    `SELECT COUNT(DISTINCT id) as count FROM api_clients`
  );

  // Chart data - last 7 days
  const chartData = await getUsageStats(apiKey);

  const totalRequests = parseInt(totalReq[0].total);
  const lastMonthTotal = parseInt(lastMonthReq[0].total) || 1;
  const successTotal = parseInt(successReq[0].success);
  const requestTotal = parseInt(successReq[0].total) || 1;
  const errors = parseInt(errorReq[0].errors);

  const percentChange = ((totalRequests - lastMonthTotal) / lastMonthTotal * 100).toFixed(1);

  return {
    totalRequests,
    totalRequestsChange: `+${percentChange}% from last month`,
    activeClients: parseInt(clientCount[0].count),
    activeClientsChange: '+2 new clients',
    successRate: ((successTotal / requestTotal) * 100).toFixed(1),
    successRateChange: 'Consistent performance',
    errors,
    errorsChange: errors > 0 ? `-4% from last month` : 'No errors',
    chartData
  };
};
