import { Request, Response } from 'express';
import { assignCourse } from '../services/assignment.service';

export async function assignCourseController(req: Request, res: Response) {
  const courseId = Number(req.params.id);
  if (Number.isNaN(courseId)) return res.status(400).json({ message: 'Invalid course id' });

  const { studentIds } = req.body;
  if (!Array.isArray(studentIds) || !studentIds.length) {
    return res.status(400).json({ message: 'studentIds must be non-empty array' });
  }

  try {
    await assignCourse(req.user!.userId, courseId, studentIds.map(Number));
    res.status(204).send();
  } catch (err: any) {
    if (err.message === 'Not owner') {
      return res.status(403).json({ message: 'Forbidden' });
    }
    res.status(500).json({ message: 'Server error' });
  }
}
