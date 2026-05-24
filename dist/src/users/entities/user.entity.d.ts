import { AuthProvider, RoleType, UserStatus } from '../interfaces/user.interface';
export declare class UserEntity {
    id: string;
    email: string;
    passwordHash: string;
    authProvider: AuthProvider;
    role: RoleType;
    status: UserStatus;
    name: string;
    permissions: string[];
    createdAt: Date;
}
export declare class PasswordResetTokenEntity {
    id: string;
    userId: string;
    token: string;
    expiresAt: Date;
}
