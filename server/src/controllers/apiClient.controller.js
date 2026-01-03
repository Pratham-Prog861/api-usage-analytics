import db from "../db/index.js";
import { generateApiKey } from "../utils/generateApiKey.js";

export const createClient = async (req, res) => {
  const { name, rate_limit } = req.body;
  const apiKey = generateApiKey();

  const { rows } = await db.query(
    `INSERT INTO api_clients (name, api_key, rate_limit)
     VALUES ($1,$2,$3) RETURNING *`,
    [name, apiKey, rate_limit || 60]
  );

  res.status(201).json(rows[0]);
};

export const getClients = async (_, res) => {
  const { rows } = await db.query("SELECT * FROM api_clients");
  res.json(rows);
};
