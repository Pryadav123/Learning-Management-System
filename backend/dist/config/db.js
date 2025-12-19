import { Pool } from 'pg';
import dotenv from 'dotenv';
dotenv.config();
export const pool = new Pool({
    connectionString: process.env.DATABASE_URL,
});
export async function closePool() {
    await pool.end();
}
//# sourceMappingURL=db.js.map