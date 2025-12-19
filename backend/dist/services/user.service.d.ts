export type Role = 'student' | 'mentor' | 'admin';
export interface User {
    id: number;
    name: string;
    email: string;
    passwordHash: string;
    role: Role;
    isMentorApproved: boolean;
}
export declare function createStudent(name: string, email: string, password: string): Promise<User>;
export declare function findUserByEmail(email: string): Promise<User | undefined>;
//# sourceMappingURL=user.service.d.ts.map