import { IUser } from './user.interface';
export interface IUserWriter {
    save(user: IUser): Promise<IUser>;
    delete(id: string): Promise<void>;
    updatePassword(id: string, passwordHash: string): Promise<void>;
    saveResetToken(userId: string, token: string, expiresAt: Date): Promise<void>;
    findResetToken(token: string): Promise<{
        userId: string;
        expiresAt: Date;
    } | null>;
    invalidateResetToken(token: string): Promise<void>;
}
