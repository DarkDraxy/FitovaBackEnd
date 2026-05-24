import { Injectable } from '@nestjs/common';
import {
  AuthStrategy,
  Credentials,
  AuthResult,
} from './interfaces/auth-strategy.interface';

@Injectable()
export class AuthContext {
  private strategy: AuthStrategy | null = null;

  setStrategy(strategy: AuthStrategy): void {
    this.strategy = strategy;
  }

  async execute(credentials: Credentials): Promise<AuthResult> {
    if (!this.strategy) {
      throw new Error('No se ha configurado una estrategia de autenticación');
    }
    return this.strategy.login(credentials);
  }
}
