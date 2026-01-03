import db from "../db/index.js";

export const trackRequest = (req, res, next) => {
  const start = Date.now();

  res.on("finish", async () => {
    try {
      await db.query(
        `INSERT INTO api_logs
        (api_key, endpoint, method, status_code, response_time, created_at)
        VALUES ($1,$2,$3,$4,$5,now())`,
        [
          req.headers["x-api-key"],
          req.originalUrl,
          req.method,
          res.statusCode,
          Date.now() - start
        ]
      );
    } catch (err) {
      console.error("Tracking failed:", err.message);
    }
  });

  next();
};
