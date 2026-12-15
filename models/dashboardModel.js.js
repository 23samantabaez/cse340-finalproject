import pool from "../db/pool.js";

export async function getBearsByUser(userId) {
  const result = await pool.query(
    `
      SELECT
        bears.id,
        bears.name,
        bears.price,
        bears.created_at,
        fur_colors.name AS fur_color,
        outfits.name AS outfit,
        accessories.name AS accessory
      FROM bears
      LEFT JOIN fur_colors
        ON bears.fur_color_id = fur_colors.id
      LEFT JOIN outfits
        ON bears.outfit_id = outfits.id
      LEFT JOIN accessories
        ON bears.accessory_id = accessories.id
      WHERE bears.user_id = $1
      ORDER BY bears.created_at DESC;
    `,
    [userId]
  );

  return result.rows;
}