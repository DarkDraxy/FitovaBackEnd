import { RoleType } from '../../users/interfaces/user.interface';
export interface Credentials {
    email?: string;
    password?: string;
    clientId?: string;
    appId?: string;
    idToken?: string;
    accessToken?: string;
}
export interface AuthResult {
    userId: string;
    role: RoleType;
}
export interface AuthStrategy {
    login(credentials: Credentials): Promise<AuthResult>;
}
