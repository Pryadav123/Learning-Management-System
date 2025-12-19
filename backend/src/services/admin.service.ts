import { pool } from '../config/db';

export async function getAllUsers() {
  const { rows } = await pool.query(
    `SELECT id, name, email, role, is_mentor_approved, created_at
     FROM users
     ORDER BY id`
  );
  return rows;
}

export async function approveMentor(userId: number) {
  const { rowCount } = await pool.query(
    `UPDATE users
     SET is_mentor_approved = TRUE
     WHERE id = $1 AND role = 'mentor'`,
    [userId]
  );
  return rowCount > 0;
}

export async function deleteUserById(userId: number) {
  const { rowCount } = await pool.query(
    `DELETE FROM users WHERE id = $1`,
    [userId]
  );
  return rowCount > 0;
}
