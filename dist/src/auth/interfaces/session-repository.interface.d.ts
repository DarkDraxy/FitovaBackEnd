import { SessionEntity } from '../entities/session.entity';
export interface ISessionRepository {
    save(session: Partial<SessionEntity>): Promise<SessionEntity>;
    findById(id: string): Promise<SessionEntity | null>;
    findByToken(token: string): Promise<SessionEntity | null>;
    revoke(id: string): Promise<void>;
    revokeByToken(token: string): Promise<void>;
    touch(id: string): Promise<void>;
    deleteExpired(): Promise<void>;
}
