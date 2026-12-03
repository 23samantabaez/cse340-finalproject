import pool from "../db/pool.js";

export async function getAllAccessories() {
  const result = await pool.query(`
    SELECT id, name, description, price, image_url
    FROM accessories
    ORDER BY name;
  `);

  return result.rows;
}