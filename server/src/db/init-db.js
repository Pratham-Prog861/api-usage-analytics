import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import pool from "./index.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const initDb = async () => {
    try {
        const sql = fs.readFileSync(path.join(__dirname, "init.sql"), "utf8");
        await pool.query(sql);
        console.log("Database initialized successfully");
        process.exit(0);
    } catch (err) {
        console.error("Error initializing database:", err);
        process.exit(1);
    }
};

initDb();
