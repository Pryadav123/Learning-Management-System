import { Request, Response } from 'express';
import { issueCertificateIfEligible } from '../services/certificate.service';

export async function getCertificateController(req: Request, res: Response) {
  const courseId = Number(req.params.courseId);
  if (Number.isNaN(courseId)) {
    return res.status(400).json({ message: 'Invalid course id' });
  }

  try {
    const { status, certificate } = await issueCertificateIfEligible(
      req.user!.userId,
      courseId
    );

    // For now, return JSON with status + cert info.
    // Later you can stream PDF or redirect to pdfUrl.
    res.json({
      completion: {
        totalChapters: status.total,
        completedChapters: status.completed,
      },
      certificate,
    });
  } catch (err: any) {
    if (err.message === 'Not assigned') {
      return res.status(403).json({ message: 'Forbidden' });
    }
    if (err.message === 'Not complete') {
      return res.status(403).json({ message: 'Course not fully completed' });
    }
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
}
