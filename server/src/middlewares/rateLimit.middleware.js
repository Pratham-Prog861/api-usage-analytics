import db from "../db/index.js";

export const rateLimiter = async (req, res, next) => {
  const { api_key, rate_limit } = req.client;

  const { rows } = await db.query(
    `SELECT COUNT(*) FROM api_logs
     WHERE api_key=$1 AND created_at > now() - interval '1 minute'`,
    [api_key]
  );

  if (Number(rows[0].count) >= rate_limit) {
    return res.status(429).json({ error: "Rate limit exceeded" });
  }

  next();
};
