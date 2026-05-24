import { Repository } from 'typeorm';
import { IUser, RoleType } from '../interfaces/user.interface';
import { IUserReader } from '../interfaces/user-reader.interface';
import { IUserWriter } from '../interfaces/user-writer.interface';
import { PasswordResetTokenEntity, UserEntity } from '../entities/user.entity';
export declare class UserRepository implements IUserReader, IUserWriter {
    private readonly userOrm;
    private readonly resetOrm;
    constructor(userOrm: Repository<UserEntity>, resetOrm: Repository<PasswordResetTokenEntity>);
    private toDomain;
    private toEntity;
    findById(id: string): Promise<IUser | null>;
    findByRole(role: RoleType): Promise<IUser[]>;
    findByEmail(email: string): Promise<IUser | null>;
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
