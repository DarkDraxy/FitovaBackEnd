import { IUser, RoleType } from './user.interface';
export interface IUserReader {
    findById(id: string): Promise<IUser | null>;
    findByRole(role: RoleType): Promise<IUser[]>;
    findByEmail(email: string): Promise<IUser | null>;
}
