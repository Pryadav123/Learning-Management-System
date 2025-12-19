import { Request, Response } from 'express';
import {
  getStudentCourses,
  getStudentCourseChapters,
} from '../services/studentCourses.service';

export async function getMyCoursesForStudent(req: Request, res: Response) {
  const courses = await getStudentCourses(req.user!.userId);
  res.json(courses);
}

export async function getCourseChaptersForStudent(req: Request, res: Response) {
  const courseId = Number(req.params.id);
  if (Number.isNaN(courseId)) {
    return res.status(400).json({ message: 'Invalid course id' });
  }

  try {
    const chapters = await getStudentCourseChapters(req.user!.userId, courseId);
    res.json(chapters);
  } catch (err: any) {
    if (err.message === 'Not assigned') {
      return res.status(403).json({ message: 'Forbidden' });
    }
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
}
