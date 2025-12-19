// src/tests/auth.test.ts
import request from 'supertest';
import app from '../app';
import { clearUsersTable } from './utils/dbTestUtils';
import { closePool } from '../config/db';
describe('Auth flow', () => {
    beforeEach(async () => {
        await clearUsersTable();
    });
    afterAll(async () => {
        await closePool();
    });
    it('registers and logs in a prem', async () => {
        const regRes = await request(app)
            .post('/api/auth/register')
            .send({ name: 'prem', email: 'prem@gmail.com', password: 'prem' });
        expect(regRes.status).toBe(201);
        const loginRes = await request(app)
            .post('/api/auth/login')
            .send({ email: 'prem@gmail.com', password: 'prem' });
        expect(loginRes.status).toBe(200);
        expect(loginRes.body.token).toBeDefined();
        expect(loginRes.body.user.role).toBe('student');
    });
});
//# sourceMappingURL=auth.test.js.map