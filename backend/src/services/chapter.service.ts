// src/services/chapter.service.ts
import { pool } from '../config/db';

export async function addChapter(
  mentorId: number,
  courseId: number,
  title: string,
  description: string,
  imageUrl: string | null,
  videoUrl: string | null,
  orderIndex: number
) {
  // ensure mentor owns course
  const course = await pool.query(
    'SELECT id FROM courses WHERE id = $1 AND mentor_id = $2',
    [courseId, mentorId]
  );
  if (!course.rowCount) throw new Error('Not owner');

  const { rows } = await pool.query(
    `INSERT INTO chapters (course_id, title, description, image_url, video_url, order_index)
     VALUES ($1, $2, $3, $4, $5, $6)
     RETURNING *`,
    [courseId, title, description, imageUrl, videoUrl, orderIndex]
  );
  return rows[0];
}

export async function getCourseChaptersForMentor(mentorId: number, courseId: number) {
  const course = await pool.query(
    'SELECT id FROM courses WHERE id = $1 AND mentor_id = $2',
    [courseId, mentorId]
  );
  if (!course.rowCount) throw new Error('Not owner');

  const { rows } = await pool.query(
    `SELECT * FROM chapters WHERE course_id = $1 ORDER BY order_index ASC`,
    [courseId]
  );
  return rows;
}
