import bcrypt from 'bcrypt';
import { pool } from '../config/db';

export type Role = 'student' | 'mentor' | 'admin';

export interface User {
  id: number;
  name: string;
  email: string;
  passwordHash: string;
  role: Role;
  isMentorApproved: boolean;
}

export async function createStudent(
  name: string,
  email: string,
  password: string
): Promise<User> {
  const client = await pool.connect();
  try {
    const existing = await client.query(
      'SELECT id FROM users WHERE email = $1',
      [email]
    );
    if ((existing.rowCount ?? 0) > 0) {
      throw new Error('Email already in use');
    }

    const passwordHash = await bcrypt.hash(password, 10);

    const result = await client.query(
      `INSERT INTO users (name, email, password_hash, role, is_mentor_approved)
       VALUES ($1, $2, $3, 'student', FALSE)
       RETURNING id, name, email, password_hash, role, is_mentor_approved`,
      [name, email, passwordHash]
    );

    const row = result.rows[0];
    return {
      id: row.id,
      name: row.name,
      email: row.email,
      passwordHash: row.password_hash,
      role: row.role,
      isMentorApproved: row.is_mentor_approved,
    };
  } finally {
    client.release();
  }
}

export async function findUserByEmail(email: string): Promise<User | undefined> {
  const result = await pool.query(
    `SELECT id, name, email, password_hash, role, is_mentor_approved
     FROM users WHERE email = $1`,
    [email]
  );
  const row = result.rows[0];
  if (!row) return undefined;
  return {
    id: row.id,
    name: row.name,
    email: row.email,
    passwordHash: row.password_hash,
    role: row.role,
    isMentorApproved: row.is_mentor_approved,
  };
}
