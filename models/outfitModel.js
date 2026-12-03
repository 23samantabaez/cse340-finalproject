import pool from "../db/pool.js";

export async function getAllOutfits() {
  const result = await pool.query(`
    SELECT id, name, description, price, image_url
    FROM outfits
    ORDER BY name;
  `);

  return result.rows;
}