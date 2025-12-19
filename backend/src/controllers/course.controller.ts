import { Request, Response } from 'express';
import {
  createCourse,
  getCoursesByMentor,
  updateCourseByMentor,
  deleteCourseByMentor,
} from '../services/course.service';

export async function createCourseController(req: Request, res: Response) {
  const { title, description } = req.body;
  if (!title || !description) {
    return res.status(400).json({ message: 'Missing fields' });
  }
  const course = await createCourse(req.user!.userId, title, description);
  res.status(201).json(course);
}

export async function getMyCoursesController(req: Request, res: Response) {
  const courses = await getCoursesByMentor(req.user!.userId);
  res.json(courses);
}

export async function updateCourseController(req: Request, res: Response) {
  const courseId = Number(req.params.id);
  if (Number.isNaN(courseId)) return res.status(400).json({ message: 'Invalid id' });

  const { title, description } = req.body;
  if (!title || !description) {
    return res.status(400).json({ message: 'Missing fields' });
  }

  const updated = await updateCourseByMentor(
    req.user!.userId,
    courseId,
    title,
    description
  );
  if (!updated) return res.status(404).json({ message: 'Course not found' });

  res.json(updated);
}

export async function deleteCourseController(req: Request, res: Response) {
  const courseId = Number(req.params.id);
  if (Number.isNaN(courseId)) return res.status(400).json({ message: 'Invalid id' });

  const ok = await deleteCourseByMentor(req.user!.userId, courseId);
  if (!ok) return res.status(404).json({ message: 'Course not found' });

  res.status(204).send();
}
