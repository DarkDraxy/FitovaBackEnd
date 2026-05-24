import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { IUser, RoleType } from '../interfaces/user.interface';
import { IUserReader } from '../interfaces/user-reader.interface';
import { IUserWriter } from '../interfaces/user-writer.interface';
import {
  PasswordResetTokenEntity,
  UserEntity,
} from '../entities/user.entity';

@Injectable()
export class UserRepository implements IUserReader, IUserWriter {
  constructor(
    @InjectRepository(UserEntity)
    private readonly userOrm: Repository<UserEntity>,
    @InjectRepository(PasswordResetTokenEntity)
    private readonly resetOrm: Repository<PasswordResetTokenEntity>,
  ) {}

  private toDomain(entity: UserEntity): IUser {
    return {
      id: entity.id,
      email: entity.email,
      passwordHash: entity.passwordHash,
      role: entity.role,
      status: entity.status,
      permissions: entity.permissions?.length ? entity.permissions : [],
      authProvider: entity.authProvider,
      name: entity.name,
      createdAt: entity.createdAt,
    };
  }

  private toEntity(user: IUser): Partial<UserEntity> {
    return {
      id: user.id,
      email: user.email,
      passwordHash: user.passwordHash,
      role: user.role,
      status: user.status,
      permissions: user.permissions,
      authProvider: user.authProvider ?? 'email',
      name: user.name,
      createdAt: user.createdAt,
    };
  }

  async findById(id: string): Promise<IUser | null> {
    const entity = await this.userOrm.findOneBy({ id });
    return entity ? this.toDomain(entity) : null;
  }

  async findByRole(role: RoleType): Promise<IUser[]> {
    const entities = await this.userOrm.findBy({ role });
    return entities.map((e) => this.toDomain(e));
  }

  async findByEmail(email: string): Promise<IUser | null> {
    const entity = await this.userOrm.findOneBy({ email });
    return entity ? this.toDomain(entity) : null;
  }

  async save(user: IUser): Promise<IUser> {
    const saved = await this.userOrm.save(this.toEntity(user));
    return this.toDomain(saved);
  }

  async delete(id: string): Promise<void> {
    await this.userOrm.delete(id);
  }

  async updatePassword(id: string, passwordHash: string): Promise<void> {
    await this.userOrm.update(id, { passwordHash });
  }

  async saveResetToken(
    userId: string,
    token: string,
    expiresAt: Date,
  ): Promise<void> {
    await this.resetOrm.save({ userId, token, expiresAt });
  }

  async findResetToken(
    token: string,
  ): Promise<{ userId: string; expiresAt: Date } | null> {
    const record = await this.resetOrm.findOneBy({ token });
    if (!record) return null;
    return { userId: record.userId, expiresAt: record.expiresAt };
  }

  async invalidateResetToken(token: string): Promise<void> {
    await this.resetOrm.delete({ token });
  }
}
