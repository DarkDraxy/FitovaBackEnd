import { AuthResult } from './auth-strategy.interface';
import { RoleType } from '../../users/interfaces/user.interface';
export interface SessionResult extends AuthResult {
    token: string;
    sessionId: string;
}
export interface ISessionManager {
    createSession(userId: string, role: RoleType): Promise<SessionResult>;
    validateSession(sessionId: string, token: string): Promise<boolean>;
    touchSession(sessionId: string): Promise<void>;
    clearSession(token: string): Promise<void>;
}
