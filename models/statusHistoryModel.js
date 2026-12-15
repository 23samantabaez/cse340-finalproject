import pool from "../db/pool.js";

export async function addStatusHistory(
  database = pool,
  { orderId, changedBy, oldStatus = null, newStatus, notes = null }
) {
  const result = await database.query(
    `
      INSERT INTO order_status_history
        (order_id, changed_by, old_status, new_status, notes)
      VALUES
        ($1, $2, $3, $4, $5)
      RETURNING *;
    `,
    [orderId, changedBy, oldStatus, newStatus, notes]
  );

  return result.rows[0];
}

export async function getStatusHistory(orderId) {
  const result = await pool.query(
    `
      SELECT
        order_status_history.id,
        order_status_history.old_status,
        order_status_history.new_status,
        order_status_history.notes,
        order_status_history.changed_at,
        users.first_name,
        users.last_name
      FROM order_status_history
      LEFT JOIN users
        ON order_status_history.changed_by = users.id
      WHERE order_status_history.order_id = $1
      ORDER BY order_status_history.changed_at ASC;
    `,
    [orderId]
  );

  return result.rows;
}