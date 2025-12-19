import { pool } from '../config/db';

export async function getCompletionStatus(
  studentId: number,
  courseId: number
) {
  const assigned = await pool.query(
    `SELECT 1 FROM course_assignments
     WHERE course_id = $1 AND student_id = $2`,
    [courseId, studentId]
  );
  if (!assigned.rowCount) {
    throw new Error('Not assigned');
  }

  const totalRes = await pool.query(
    `SELECT COUNT(*)::int AS count
     FROM chapters
     WHERE course_id = $1`,
    [courseId]
  );
  const total = totalRes.rows[0].count as number;

  const completedRes = await pool.query(
    `SELECT COUNT(*)::int AS count
     FROM progress p
     JOIN chapters ch ON ch.id = p.chapter_id
     WHERE p.student_id = $1
       AND ch.course_id = $2`,
    [studentId, courseId]
  );
  const completed = completedRes.rows[0].count as number;

  return {
    total,
    completed,
    isComplete: total > 0 && completed === total,
  };
}

export async function issueCertificateIfEligible(
  studentId: number,
  courseId: number
) {
  const status = await getCompletionStatus(studentId, courseId);
  if (!status.isComplete) {
    throw new Error('Not complete');
  }

  // Placeholder for PDF generation.
  // For now, just store a dummy URL or token.
  const pdfUrl = `https://example.com/certificates/course-${courseId}-student-${studentId}.pdf`;

  const existing = await pool.query(
    `SELECT id, course_id, student_id, issued_at, pdf_url
     FROM certificates
     WHERE course_id = $1 AND student_id = $2`,
    [courseId, studentId]
  );
  if (existing.rowCount) {
    return { status, certificate: existing.rows[0] };
  }

  const { rows } = await pool.query(
    `INSERT INTO certificates (course_id, student_id, pdf_url)
     VALUES ($1, $2, $3)
     RETURNING id, course_id, student_id, issued_at, pdf_url`,
    [courseId, studentId, pdfUrl]
  );
  return { status, certificate: rows[0] };
}
