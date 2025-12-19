// src/services/assignment.service.ts
import { pool } from '../config/db';

export async function assignCourseToStudents(mentorId: number, courseId: number, studentIds: number[]) {
  const course = await pool.query(
    'SELECT id FROM courses WHERE id = $1 AND mentor_id = $2',
    [courseId, mentorId]
  );
  if (!course.rowCount) throw new Error('Not owner');

  const values = studentIds.map((id, i) => `($1, $${i + 2})`).join(',');
  const params = [courseId, ...studentIds];

  if (!values) return;

  await pool.query(
    `INSERT INTO course_assignments (course_id, student_id)
     VALUES ${values}
     ON CONFLICT (course_id, student_id) DO NOTHING`,
    params
  );
}

// Backwards-compatible export name expected by controllers
export const assignCourse = assignCourseToStudents;
