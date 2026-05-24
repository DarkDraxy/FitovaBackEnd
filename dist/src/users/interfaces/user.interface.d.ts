export type RoleType = 'usuario' | 'nutricionista' | 'entrenador' | 'administrador';
export type UserStatus = 'activo' | 'pendiente_verificacion' | 'bloqueado';
export type AuthProvider = 'email' | 'google' | 'meta';
export interface IUser {
    id?: string;
    email: string;
    passwordHash?: string;
    role: RoleType;
    status: UserStatus;
    permissions: string[];
    authProvider?: AuthProvider;
    name?: string;
    createdAt: Date;
}
export interface RegisterDTO {
    email: string;
    passwordHash?: string;
    role: RoleType;
    name: string;
}
