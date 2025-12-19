import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import authRoutes from './routes/auth.routes';
import testRoutes from './routes/test.routes';
dotenv.config();
const app = express();
app.use(cors());
app.use(express.json());
app.use('/api/test', testRoutes);
//health check
app.get('/health', (_req, res) => {
    res.json({ status: 'ok' });
});
//routes
app.use('/api/auth', authRoutes);
export default app;
//# sourceMappingURL=app.js.map