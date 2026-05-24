import { IUser, RegisterDTO } from '../interfaces/user.interface';
export declare class Entrenador implements IUser {
    id: string;
    email: string;
    passwordHash?: string;
    role: 'entrenador';
    status: IUser['status'];
    permissions: string[];
    authProvider: IUser['authProvider'];
    name?: string;
    createdAt: Date;
    constructor(data: RegisterDTO & Partial<IUser>);
}
