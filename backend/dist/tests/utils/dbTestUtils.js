// src/tests/utils/dbTestUtils.ts
import { pool } from '../../config/db';
export async function clearUsersTable() {
    await pool.query('DELETE FROM users;');
}
//# sourceMappingURL=dbTestUtils.js.map