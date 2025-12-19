import { Request, Response } from 'express';
import { addChapterForMentor, getChaptersForMentor } from '../services/chapter.service';

export async function addChapterController(req: Request, res: Response) {
  const courseId = Number(req.params.id);
  if (Number.isNaN(courseId)) return res.status(400).json({ message: 'Invalid course id' });

  const { title, description, imageUrl, videoUrl, orderIndex } = req.body;
  if (!title || !description || typeof orderIndex !== 'number') {
    return res.status(400).json({ message: 'Missing or invalid fields' });
  }

  try {
    const chapter = await addChapterForMentor(
      req.user!.userId,
      courseId,
      title,
      description,
      imageUrl ?? null,
      videoUrl ?? null,
      orderIndex
    );
    res.status(201).json(chapter);
  } catch (err: any) {
    if (err.message === 'Not owner') {
      return res.status(403).json({ message: 'Forbidden' });
    }
    res.status(500).json({ message: 'Server error' });
  }
}

export async function getChaptersForCourseController(req: Request, res: Response) {
  const courseId = Number(req.params.id);
  if (Number.isNaN(courseId)) return res.status(400).json({ message: 'Invalid course id' });

  try {
    const chapters = await getChaptersForMentor(req.user!.userId, courseId);
    res.json(chapters);
  } catch (err: any) {
    if (err.message === 'Not owner') {
      return res.status(403).json({ message: 'Forbidden' });
    }
    res.status(500).json({ message: 'Server error' });
  }
}
