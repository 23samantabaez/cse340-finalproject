import pool from "../db/pool.js";

export async function getAllFurColors() {
  const result = await pool.query(`
    SELECT id, name, color_code
    FROM fur_colors
    ORDER BY name;
  `);

  return result.rows;
}