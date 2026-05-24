import { JwtService } from '@nestjs/jwt';
import { ISessionManager, SessionResult } from '../interfaces/session-manager.interface';
import { SessionRepository } from '../repositories/session.repository';
import { RoleType } from '../../users/interfaces/user.interface';
export declare class SessionManager implements ISessionManager {
    private readonly sessionRepo;
    private readonly jwtService;
    private readonly activityCache;
    constructor(sessionRepo: SessionRepository, jwtService: JwtService);
    createSession(userId: string, role: RoleType): Promise<SessionResult>;
    validateSession(sessionId: string, token: string): Promise<boolean>;
    touchSession(sessionId: string): Promise<void>;
    clearSession(token: string): Promise<void>;
    private resolveExpiryDate;
}
