import { Request, Response } from 'express';
import jwt from 'jsonwebtoken';
import bcrypt from 'bcrypt';
import { createStudent, findUserByEmail } from '../services/user.service';

const JWT_SECRET = process.env.JWT_SECRET || 'dev-secret';

export async function registerStudent(req: Request, res: Response) {
  try {
    console.log('registerStudent called with body:', req.body);
    const { name, email, password } = req.body;
    if (!name || !email || !password) {
      console.log('registerStudent: missing fields', { name, email, password });
      return res.status(400).json({ message: 'Missing fields' });
    }
    console.log('registerStudent: creating student', email);
    const user = await createStudent(name, email, password);
    console.log('registerStudent: created user id', user.id);
    return res.status(201).json({
      id: user.id,
      name: user.name,
      email: user.email,
      role: user.role,
    });
  } catch (err: any) {
    console.error('registerStudent error:', err?.message || err);
    if (err.message === 'Email already in use') {
      return res.status(409).json({ message: err.message });
    }
    console.error(err);
    return res.status(500).json({ message: 'Server error' });
  }
}

export async function login(req: Request, res: Response) {
  try {
    console.log('login called with body:', req.body);
    const { email, password } = req.body;
    if (!email || !password) {
      console.log('login: missing fields', { email, password });
      return res.status(400).json({ message: 'Missing fields' });
    }

    const user = await findUserByEmail(email);
    if (!user) {
      return res.status(401).json({ message: 'Invalid credentials' });
    }

    const ok = await bcrypt.compare(password, user.passwordHash);
    if (!ok) {
      console.log('login: invalid credentials for', email);
      return res.status(401).json({ message: 'Invalid credentials' });
    }

    const token = jwt.sign(
      { userId: user.id, role: user.role },
      JWT_SECRET,
      { expiresIn: '1h' }
    );
    console.log('login: success for', email);

    return res.json({
      token,
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role,
      },
    });
  } catch (err) {
    console.error('login error:', err);
    console.error(err);
    return res.status(500).json({ message: 'Server error' });
  }
}
