import { IUser, RegisterDTO } from '../interfaces/user.interface';
export declare class Nutricionista implements IUser {
    id: string;
    email: string;
    passwordHash?: string;
    role: 'nutricionista';
    status: IUser['status'];
    permissions: string[];
    authProvider: IUser['authProvider'];
    name?: string;
    createdAt: Date;
    constructor(data: RegisterDTO & Partial<IUser>);
}
