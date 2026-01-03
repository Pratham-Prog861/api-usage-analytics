import db from "../db/index.js";

export const verifyApiKey = async (req, res, next) => {
  const apiKey = req.headers["x-api-key"];
  if (!apiKey) return res.status(401).json({ error: "API key missing" });

  const { rows } = await db.query(
    "SELECT * FROM api_clients WHERE api_key = $1",
    [apiKey]
  );

  if (!rows.length)
    return res.status(403).json({ error: "Invalid API key" });

  req.client = rows[0];
  next();
};
