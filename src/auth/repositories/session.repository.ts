import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { LessThan, Repository } from 'typeorm';
import { ISessionRepository } from '../interfaces/session-repository.interface';
import { SessionEntity } from '../entities/session.entity';

@Injectable()
export class SessionRepository implements ISessionRepository {
  constructor(
    @InjectRepository(SessionEntity)
    private readonly orm: Repository<SessionEntity>,
  ) {}

  save(session: Partial<SessionEntity>): Promise<SessionEntity> {
    return this.orm.save(session);
  }

  findById(id: string): Promise<SessionEntity | null> {
    return this.orm.findOneBy({ id });
  }

  findByToken(token: string): Promise<SessionEntity | null> {
    return this.orm.findOneBy({ token, revoked: false });
  }

  async revoke(id: string): Promise<void> {
    await this.orm.update(id, { revoked: true });
  }

  async revokeByToken(token: string): Promise<void> {
    await this.orm.update({ token }, { revoked: true });
  }

  async touch(id: string): Promise<void> {
    await this.orm.update(id, { lastActivityAt: new Date() });
  }

  async deleteExpired(): Promise<void> {
    await this.orm.delete({ expiresAt: LessThan(new Date()) });
  }
}
