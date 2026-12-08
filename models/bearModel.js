import pool from "../db/pool.js";

export async function createBear({
  userId,
  name,
  furColorId,
  outfitId,
  accessoryId
}) {
  const result = await pool.query(
    `
      INSERT INTO bears
        (user_id, name, fur_color_id, outfit_id, accessory_id, price)
      VALUES
        ($1, $2, $3, $4, $5, $6)
      RETURNING id, user_id, name, fur_color_id, outfit_id, accessory_id, price;
    `,
    [userId, name, furColorId, outfitId, accessoryId, 29.99]
  );

  return result.rows[0];
}

export async function getBearByIdForUser(bearId, userId) {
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
      WHERE bears.id = $1
        AND bears.user_id = $2;
    `,
    [bearId, userId]
  );

  return result.rows[0];
}