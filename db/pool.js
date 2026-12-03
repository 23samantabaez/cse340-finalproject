import "dotenv/config";
import pg from "pg";

const { Pool } = pg;

if (!process.env.DB_URL) {
  throw new Error("DB_URL is missing from the .env file.");
}

const pool = new Pool({
  connectionString: process.env.DB_URL,

  // Render usually requires SSL in production.
  // Your local database can use a normal connection.
  ssl:
    process.env.NODE_ENV === "production"
      ? { rejectUnauthorized: false }
      : undefined
});

export async function testConnection() {
  const result = await pool.query("SELECT NOW() AS current_time");

  console.log("PostgreSQL connected successfully.");
  console.log("Database time:", result.rows[0].current_time);
}

export default pool;