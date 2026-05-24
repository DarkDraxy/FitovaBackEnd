import { RoleType } from '../../users/interfaces/user.interface';
export declare class SessionEntity {
    id: string;
    userId: string;
    role: RoleType;
    token: string;
    expiresAt: Date;
    lastActivityAt: Date;
    revoked: boolean;
    createdAt: Date;
    updatedAt: Date;
}
