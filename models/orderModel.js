import pool from "../db/pool.js";
import { addStatusHistory } from "./statusHistoryModel.js";

export async function createOrderFromBear({ userId, bearId }) {
  const client = await pool.connect();

  try {
    await client.query("BEGIN");

    const bearResult = await client.query(
      `
        SELECT id, name, price
        FROM bears
        WHERE id = $1
          AND user_id = $2
        FOR UPDATE;
      `,
      [bearId, userId]
    );

    const bear = bearResult.rows[0];

    if (!bear) {
      const error = new Error("Bear not found.");
      error.status = 404;
      throw error;
    }

    const orderResult = await client.query(
      `
        INSERT INTO orders
          (user_id, total_amount, status)
        VALUES
          ($1, $2, 'Selected')
        RETURNING *;
      `,
      [userId, bear.price]
    );

    const order = orderResult.rows[0];

    await client.query(
      `
        INSERT INTO order_items
          (order_id, bear_id, bear_name, price, quantity)
        VALUES
          ($1, $2, $3, $4, 1);
      `,
      [order.id, bear.id, bear.name, bear.price]
    );

    await addStatusHistory(client, {
      orderId: order.id,
      changedBy: userId,
      oldStatus: null,
      newStatus: "Selected",
      notes: "Order created."
    });

    await client.query("COMMIT");

    return order;
  } catch (error) {
    await client.query("ROLLBACK");
    throw error;
  } finally {
    client.release();
  }
}

export async function getOrderByIdForUser(orderId, userId) {
  const orderResult = await pool.query(
    `
      SELECT
        orders.id,
        orders.total_amount,
        orders.status,
        orders.created_at,
        orders.updated_at
      FROM orders
      WHERE orders.id = $1
        AND orders.user_id = $2;
    `,
    [orderId, userId]
  );

  const order = orderResult.rows[0];

  if (!order) {
    return null;
  }

  const itemResult = await pool.query(
    `
      SELECT
        id,
        bear_id,
        bear_name,
        price,
        quantity
      FROM order_items
      WHERE order_id = $1
      ORDER BY id;
    `,
    [orderId]
  );

  return {
    ...order,
    items: itemResult.rows
  };
}

export async function getOrdersByUser(userId) {
  const result = await pool.query(
    `
      SELECT
        orders.id,
        orders.total_amount,
        orders.status,
        orders.created_at,
        order_items.bear_name
      FROM orders
      JOIN order_items
        ON orders.id = order_items.order_id
      WHERE orders.user_id = $1
      ORDER BY orders.created_at DESC;
    `,
    [userId]
  );

  return result.rows;
}