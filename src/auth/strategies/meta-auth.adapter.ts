import { Injectable } from '@nestjs/common';
import {
  AuthStrategy,
  Credentials,
  AuthResult,
} from '../interfaces/auth-strategy.interface';
import { MetaSDK } from '../external/meta.sdk';
import { UserRepository } from '../../users/repositories/user.repository';
import { v4 as uuidv4 } from 'uuid';

@Injectable()
export class MetaAuthAdapter implements AuthStrategy {
  constructor(private readonly userRepo: UserRepository) {}

  async login(credentials: Credentials): Promise<AuthResult> {
    const metaResponse = await MetaSDK.authenticate({
      appId: credentials.appId ?? process.env.META_APP_ID,
      permissions: ['email', 'public_profile'],
      accessToken: credentials.accessToken,
    });

    const email =
      metaResponse.email ?? `meta-${metaResponse.userId}@fitova.local`;
    let user = await this.userRepo.findByEmail(email);
    if (!user) {
      user = await this.userRepo.save({
        id: uuidv4(),
        email,
        role: 'usuario',
        status: 'activo',
        permissions: ['read:own', 'write:own'],
        authProvider: 'meta',
        createdAt: new Date(),
      });
    }

    return { userId: user.id!, role: user.role };
  }
}
