import { Injectable } from '@nestjs/common';
import * as bcrypt from 'bcrypt';
import {
  AuthStrategy,
  Credentials,
  AuthResult,
} from '../interfaces/auth-strategy.interface';
import { UserRepository } from '../../users/repositories/user.repository';
import { AuthException } from '../../common/exceptions/auth.exception';

@Injectable()
export class EmailAuthStrategy implements AuthStrategy {
  constructor(private readonly userRepo: UserRepository) {}

  async login(credentials: Credentials): Promise<AuthResult> {
    if (!credentials.email || !credentials.password) {
      throw new AuthException('Email y contraseña son obligatorios');
    }

    const user = await this.userRepo.findByEmail(credentials.email);
    if (!user || !user.passwordHash) {
      throw new AuthException('Credenciales inválidas');
    }

    let passwordMatch = false;
    try {
      passwordMatch = await bcrypt.compare(
        credentials.password,
        user.passwordHash,
      );
    } catch {
      throw new AuthException('Credenciales inválidas');
    }
    if (!passwordMatch) {
      throw new AuthException('Credenciales inválidas');
    }

    if (user.status === 'pendiente_verificacion') {
      throw new AuthException('Cuenta pendiente de verificación (RN-21)');
    }

    return { userId: user.id!, role: user.role };
  }
}
