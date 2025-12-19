import { Request, Response, NextFunction } from 'express';
export interface AuthUser {
    userId: number;
    role: 'student' | 'mentor' | 'admin';
}
declare global {
    namespace Express {
        interface Request {
            user?: AuthUser;
        }
    }
}
export declare function authMiddleware(req: Request, res: Response, next: NextFunction): Response<any, Record<string, any>> | undefined;
//# sourceMappingURL=authMiddleware.d.ts.map