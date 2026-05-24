import { JwtService } from '@nestjs/jwt';
import { SessionManager } from '../../src/auth/session/session-manager';
import { SessionRepository } from '../../src/auth/repositories/session.repository';

describe('SessionManager', () => {
  const sessionRepo: jest.Mocked<Pick<SessionRepository, 'save' | 'findById' | 'findByToken' | 'revoke' | 'touch'>> = {
    save: jest.fn(),
    findById: jest.fn(),
    findByToken: jest.fn(),
    revoke: jest.fn(),
    touch: jest.fn(),
  };

  const jwtService = {
    sign: jest.fn().mockReturnValue('signed-jwt-token'),
  } as unknown as JwtService;

  const manager = new SessionManager(
    sessionRepo as unknown as SessionRepository,
    jwtService,
  );

  beforeEach(() => jest.clearAllMocks());

  it('creates a session with JWT persisted in PostgreSQL', async () => {
    sessionRepo.save.mockResolvedValue({} as any);

    const result = await manager.createSession('user-1', 'usuario');

    expect(result.token).toBe('signed-jwt-token');
    expect(result.userId).toBe('user-1');
    expect(result.sessionId).toBeDefined();
    expect(sessionRepo.save).toHaveBeenCalledWith(
      expect.objectContaining({
        userId: 'user-1',
        role: 'usuario',
        token: 'signed-jwt-token',
        revoked: false,
      }),
    );
  });

  it('validates an active session', async () => {
    const now = new Date();
    sessionRepo.findById.mockResolvedValue({
      id: 'session-1',
      token: 'signed-jwt-token',
      revoked: false,
      expiresAt: new Date(now.getTime() + 60_000),
      lastActivityAt: now,
    } as any);

    const isValid = await manager.validateSession(
      'session-1',
      'signed-jwt-token',
    );

    expect(isValid).toBe(true);
  });

  it('revokes session on logout', async () => {
    sessionRepo.findByToken.mockResolvedValue({ id: 'session-1' } as any);

    await manager.clearSession('signed-jwt-token');

    expect(sessionRepo.revoke).toHaveBeenCalledWith('session-1');
  });
});
