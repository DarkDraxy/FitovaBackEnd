import {
  Injectable,
  CanActivate,
  ExecutionContext,
  UnauthorizedException,
} from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { SessionManager } from '../../auth/session/session-manager';

interface JwtPayload {
  userId: string;
  role: string;
  sessionId: string;
}

@Injectable()
export class AuthGuard implements CanActivate {
  constructor(
    private readonly jwtService: JwtService,
    private readonly sessionManager: SessionManager,
  ) {}

  async canActivate(context: ExecutionContext): Promise<boolean> {
    const request = context.switchToHttp().getRequest();
    const token = request.headers.authorization?.replace('Bearer ', '');

    if (!token) {
      throw new UnauthorizedException('Se requiere autenticación (RN-02)');
    }

    try {
      const payload = this.jwtService.verify<JwtPayload>(token);

      if (!payload.sessionId) {
        throw new UnauthorizedException('Token inválido o expirado');
      }

      const isValid = await this.sessionManager.validateSession(
        payload.sessionId,
        token,
      );
      if (!isValid) {
        throw new UnauthorizedException(
          'Sesión expirada por inactividad o token revocado (RNF-05)',
        );
      }

      await this.sessionManager.touchSession(payload.sessionId);
      request.user = payload;
      return true;
    } catch (error) {
      if (error instanceof UnauthorizedException) {
        throw error;
      }
      throw new UnauthorizedException('Token inválido o expirado');
    }
  }
}
