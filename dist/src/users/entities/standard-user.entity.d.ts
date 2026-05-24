import { IUser, RegisterDTO } from '../interfaces/user.interface';
export declare class UsuarioFinal implements IUser {
    id: string;
    email: string;
    passwordHash?: string;
    role: IUser['role'];
    status: IUser['status'];
    permissions: string[];
    authProvider: IUser['authProvider'];
    name?: string;
    createdAt: Date;
    constructor(data: RegisterDTO & Partial<IUser>);
}
