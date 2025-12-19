// src/services/studentCourses.service.ts
import { pool } from '../config/db';

export async function getStudentCourses(studentId: number) {
  const { rows } = await pool.query(
    `SELECT c.id, c.title, c.description, c.mentor_id, c.created_at
     FROM courses c
     JOIN course_assignments ca ON ca.course_id = c.id
     WHERE ca.student_id = $1`,
    [studentId]
  );
  return rows;
}

export async function getCourseChaptersForStudent(studentId: number, courseId: number) {
  const assigned = await pool.query(
    `SELECT 1 FROM course_assignments WHERE course_id = $1 AND student_id = $2`,
    [courseId, studentId]
  );
  if (!assigned.rowCount) throw new Error('Not assigned');

  const { rows } = await pool.query(
    `SELECT ch.*, 
            EXISTS (
              SELECT 1 FROM progress p 
              WHERE p.chapter_id = ch.id 
              AND p.student_id = $1
            ) AS completed
     FROM chapters ch
     WHERE ch.course_id = $2
     ORDER BY ch.order_index ASC`,
    [studentId, courseId]
  );
  return rows;
}
