import { Request, Response } from 'express';
import { getAllUsers, approveMentor, deleteUserById } from '../services/admin.service';

export async function listUsers(req: Request, res: Response) {
  const users = await getAllUsers();
  res.json(users);
}

export async function approveMentorController(req: Request, res: Response) {
  const id = Number(req.params.id);
  if (Number.isNaN(id)) return res.status(400).json({ message: 'Invalid id' });

  const ok = await approveMentor(id);
  if (!ok) return res.status(404).json({ message: 'Mentor not found' });

  res.json({ message: 'Mentor approved' });
}

export async function deleteUserController(req: Request, res: Response) {
  const id = Number(req.params.id);
  if (Number.isNaN(id)) return res.status(400).json({ message: 'Invalid id' });

  const ok = await deleteUserById(id);
  if (!ok) return res.status(404).json({ message: 'User not found' });

  res.status(204).send();
}
