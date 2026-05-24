import { Injectable } from '@nestjs/common';
import {
  AuthStrategy,
  Credentials,
  AuthResult,
} from '../interfaces/auth-strategy.interface';
import { GoogleSDK } from '../external/google.sdk';
import { UserRepository } from '../../users/repositories/user.repository';
import { v4 as uuidv4 } from 'uuid';

@Injectable()
export class GoogleAuthAdapter implements AuthStrategy {
  constructor(private readonly userRepo: UserRepository) {}

  async login(credentials: Credentials): Promise<AuthResult> {
    const googleResponse = await GoogleSDK.signIn({
      clientId: credentials.clientId ?? process.env.GOOGLE_CLIENT_ID,
      scope: 'openid email profile',
      idToken: credentials.idToken,
    });

    let user = await this.userRepo.findByEmail(googleResponse.email);
    if (!user) {
      user = await this.userRepo.save({
        id: uuidv4(),
        email: googleResponse.email,
        role: 'usuario',
        status: 'activo',
        permissions: ['read:own', 'write:own'],
        authProvider: 'google',
        createdAt: new Date(),
      });
    }

    return { userId: user.id!, role: user.role };
  }
}
