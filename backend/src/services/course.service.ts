// src/services/course.service.ts
import { pool } from '../config/db';

export async function createCourse(mentorId: number, title: string, description: string) {
  const { rows } = await pool.query(
    `INSERT INTO courses (title, description, mentor_id)
     VALUES ($1, $2, $3)
     RETURNING id, title, description, mentor_id, created_at`,
    [title, description, mentorId]
  );
  return rows[0];
}

export async function getMentorCourses(mentorId: number) {
  const { rows } = await pool.query(
    `SELECT id, title, description, mentor_id, created_at
     FROM courses
     WHERE mentor_id = $1
     ORDER BY created_at DESC`,
    [mentorId]
  );
  return rows;
}

export async function updateCourse(mentorId: number, courseId: number, title: string, description: string) {
  const { rowCount, rows } = await pool.query(
    `UPDATE courses
     SET title = $1, description = $2
     WHERE id = $3 AND mentor_id = $4
     RETURNING id, title, description, mentor_id, created_at`,
    [title, description, courseId, mentorId]
  );
  if (!rowCount) return null;
  return rows[0];
}

export async function deleteCourse(mentorId: number, courseId: number) {
  const { rowCount } = await pool.query(
    `DELETE FROM courses WHERE id = $1 AND mentor_id = $2`,
    [courseId, mentorId]
  );
  return rowCount > 0;
}
