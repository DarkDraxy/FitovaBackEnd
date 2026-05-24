import { Injectable } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { randomUUID } from 'crypto';
import { ISessionManager, SessionResult } from '../interfaces/session-manager.interface';
import { SessionRepository } from '../repositories/session.repository';
import { RoleType } from '../../users/interfaces/user.interface';

@Injectable()
export class SessionManager implements ISessionManager {
  private readonly activityCache = new Map<string, Date>();

  constructor(
    private readonly sessionRepo: SessionRepository,
    private readonly jwtService: JwtService,
  ) {}

  async createSession(userId: string, role: RoleType): Promise<SessionResult> {
    const sessionId = randomUUID();
    const expiresIn = process.env.JWT_EXPIRES_IN ?? '7d';
    const token = this.jwtService.sign(
      { userId, role, sessionId },
      { expiresIn: expiresIn as `${number}d` },
    );

    const expiresAt = this.resolveExpiryDate(expiresIn);
    const now = new Date();

    await this.sessionRepo.save({
      id: sessionId,
      userId,
      role,
      token,
      expiresAt,
      lastActivityAt: now,
      revoked: false,
    });

    this.activityCache.set(sessionId, now);

    return { token, userId, role, sessionId };
  }

  async validateSession(sessionId: string, token: string): Promise<boolean> {
    const session = await this.sessionRepo.findById(sessionId);
    if (!session || session.revoked || session.token !== token) {
      return false;
    }

    const now = new Date();
    if (session.expiresAt <= now) {
      return false;
    }

    const inactivityMs =
      parseInt(process.env.SESSION_INACTIVITY_MINUTES || '30', 10) * 60 * 1000;
    const lastActivity =
      this.activityCache.get(sessionId) ?? session.lastActivityAt;

    if (now.getTime() - lastActivity.getTime() > inactivityMs) {
      await this.sessionRepo.revoke(sessionId);
      this.activityCache.delete(sessionId);
      return false;
    }

    return true;
  }

  async touchSession(sessionId: string): Promise<void> {
    const now = new Date();
    this.activityCache.set(sessionId, now);
    await this.sessionRepo.touch(sessionId);
  }

  async clearSession(token: string): Promise<void> {
    const session = await this.sessionRepo.findByToken(token);
    if (session) {
      await this.sessionRepo.revoke(session.id);
      this.activityCache.delete(session.id);
    }
  }

  private resolveExpiryDate(expiresIn: string): Date {
    const match = expiresIn.match(/^(\d+)([dhms])$/);
    if (!match) {
      return new Date(Date.now() + 7 * 24 * 60 * 60 * 1000);
    }

    const value = parseInt(match[1], 10);
    const unit = match[2];
    const multipliers: Record<string, number> = {
      d: 24 * 60 * 60 * 1000,
      h: 60 * 60 * 1000,
      m: 60 * 1000,
      s: 1000,
    };

    return new Date(Date.now() + value * multipliers[unit]);
  }
}
