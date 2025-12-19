import { Router } from 'express';
import { authMiddleware } from '../middleware/authMiddleware';
import { requireRole } from '../middleware/roleMiddleware';
import { completeChapter } from '../services/progress.service';
import { getStudentCourses } from '../services/studentCourses.service';
import { getCompletionStatus } from '../services/certificate.service';

const router = Router();

// Student-only endpoints
router.use(authMiddleware, requireRole('student'));

// Mark a chapter complete (must follow sequential rules enforced in service)
router.post('/progress/:chapterId/complete', async (req, res) => {
  const chapterId = Number(req.params.chapterId);
  if (Number.isNaN(chapterId)) return res.status(400).json({ message: 'Invalid chapter id' });

  try {
    await completeChapter(req.user!.userId, chapterId);
    return res.status(204).send(null);
  } catch (err: any) {
    if (err.message === 'Not assigned') return res.status(403).json({ message: 'Forbidden' });
    if (err.message === 'Previous chapter not completed') return res.status(409).json({ message: 'Previous chapter not completed' });
    console.error('completeChapter error:', err);
    return res.status(500).json({ message: 'Server error' });
  }
});

// Return progress summary for the current student across assigned courses
router.get('/progress/my', async (req, res) => {
  try {
    const courses = await getStudentCourses(req.user!.userId);
    const results = [] as any[];
    for (const c of courses) {
      try {
        const status = await getCompletionStatus(req.user!.userId, c.id);
        results.push({ courseId: c.id, title: c.title, status });
      } catch (e: any) {
        // If not assigned or other error, skip or include error
        results.push({ courseId: c.id, title: c.title, error: e?.message || String(e) });
      }
    }
    return res.json(results);
  } catch (err) {
    console.error('progress/my error:', err);
    return res.status(500).json({ message: 'Server error' });
  }
});

export default router;
