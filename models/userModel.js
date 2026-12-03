import pool from "../db/pool.js";

export async function findUserByEmail(email) {
  const result = await pool.query(
    `
      SELECT id, first_name, last_name, email, password_hash, role
      FROM users
      WHERE LOWER(email) = LOWER($1);
    `,
    [email]
  );

  return result.rows[0];
}

export async function createUser({
  firstName,
  lastName,
  email,
  passwordHash
}) {
  const result = await pool.query(
    `
      INSERT INTO users
        (first_name, last_name, email, password_hash)
      VALUES
        ($1, $2, $3, $4)
      RETURNING id, first_name, last_name, email, role;
    `,
    [firstName, lastName, email, passwordHash]
  );

  return result.rows[0];
}