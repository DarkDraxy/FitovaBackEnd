import { v4 as uuidv4 } from 'uuid';
import { IUser, RegisterDTO } from '../interfaces/user.interface';

export class UsuarioFinal implements IUser {
  id: string;
  email: string;
  passwordHash?: string;
  role: IUser['role'];
  status: IUser['status'];
  permissions: string[];
  authProvider: IUser['authProvider'];
  name?: string;
  createdAt: Date;

  constructor(data: RegisterDTO & Partial<IUser>) {
    this.id = data.id ?? uuidv4();
    this.email = data.email;
    this.passwordHash = data.passwordHash;
    this.role = data.role;
    this.status = data.status ?? 'activo';
    this.permissions = data.permissions ?? ['read:own', 'write:own'];
    this.authProvider = data.authProvider ?? 'email';
    this.name = data.name;
    this.createdAt = data.createdAt ?? new Date();
  }
}
