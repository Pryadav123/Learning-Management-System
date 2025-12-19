// src/services/progress.service.ts
import { pool } from '../config/db';

export async function completeChapter(studentId: number, chapterId: number) {
  const { rows } = await pool.query(
    `SELECT ch.id, ch.course_id, ch.order_index
     FROM chapters ch
     JOIN course_assignments ca ON ca.course_id = ch.course_id
     WHERE ch.id = $1 AND ca.student_id = $2`,
    [chapterId, studentId]
  );
  const ch = rows[0];
  if (!ch) throw new Error('Not assigned');

  if (ch.order_index > 1) {
    const prev = await pool.query(
      `SELECT 1 FROM chapters ch2
       JOIN progress p ON p.chapter_id = ch2.id
       WHERE ch2.course_id = $1
         AND ch2.order_index = $2
         AND p.student_id = $3`,
      [ch.course_id, ch.order_index - 1, studentId]
    );
    if (!prev.rowCount) throw new Error('Previous chapter not completed');
  }

  await pool.query(
    `INSERT INTO progress (student_id, chapter_id)
     VALUES ($1, $2)
     ON CONFLICT (student_id, chapter_id) DO NOTHING`,
    [studentId, chapterId]
  );
}
