import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import authRoutes from './routes/auth.routes';
import testRoutes from './routes/test.routes';
import adminRoutes from './routes/admin.routes';
import courseRoutes from './routes/course.routes';
import chapterRoutes from './routes/chapter.routes';
import { assignCourseController } from './controllers/assignment.controller';
import studentRoutes from './routes/student.routes';
import progressRoutes from './routes/progress.routes';
import certificateRoutes from './routes/certificate.routes';
import { pool } from './config/db';
import adminApiRoutes from './routes/admin.api';

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());
app.use('/api/test', testRoutes);
// Mount auth routes early so public endpoints (register/login) are not intercepted
app.use('/api/auth', authRoutes);
// adminRoutes exports helper functions (not an express router) — skip mounting here
app.use('/api/courses', courseRoutes);
app.use('/api', chapterRoutes);
app.use('/api/student', studentRoutes);
app.use('/api', progressRoutes);
app.use('/api', certificateRoutes);
app.use('/api/admin', adminApiRoutes);

//health check
app.get('/health', (_req, res) => {
    res.json({status: 'ok'});
})

// debug DB connection
app.get('/api/debug/db', async (_req, res) => {
    try {
        console.log('debug/db: querying SELECT 1');
        const result = await pool.query('SELECT 1 AS ok');
        return res.json({ok: true, rows: result.rows});
    } catch (err: any) {
        console.error('debug/db error:', err?.message || err);
        return res.status(500).json({ok: false, error: err?.message || String(err)});
    }
});

//routes

export default app;