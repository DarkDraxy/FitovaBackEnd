import {
  ConflictException,
  Injectable,
} from '@nestjs/common';
import * as bcrypt from 'bcrypt';
import * as crypto from 'crypto';
import { AuthContext } from './auth.context';
import { EmailAuthStrategy } from './strategies/email-auth.strategy';
import { GoogleAuthAdapter } from './strategies/google-auth.adapter';
import { MetaAuthAdapter } from './strategies/meta-auth.adapter';
import { SessionManager } from './session/session-manager';
import { UserFactory } from '../users/factories/user.factory';
import { StandardUserFactory } from '../users/factories/standard-user.factory';
import { ExpertFactory } from '../users/factories/expert.factory';
import { RegisterDTO } from '../users/interfaces/user.interface';
import { UserRepository } from '../users/repositories/user.repository';
import { MailService } from '../common/services/mail.service';
import { ValidationException } from '../common/exceptions/validation.exception';
import { Credentials } from './interfaces/auth-strategy.interface';

@Injectable()
export class AuthService {
  constructor(
    private readonly authContext: AuthContext,
    private readonly emailStrategy: EmailAuthStrategy,
    private readonly googleAdapter: GoogleAuthAdapter,
    private readonly metaAdapter: MetaAuthAdapter,
    private readonly standardUserFactory: StandardUserFactory,
    private readonly expertFactory: ExpertFactory,
    private readonly userRepo: UserRepository,
    private readonly mailService: MailService,
    private readonly sessionManager: SessionManager,
  ) {}

  async registerWithEmail(dto: RegisterDTO & { password: string }) {
    const existing = await this.userRepo.findByEmail(dto.email);
    if (existing) {
      throw new ConflictException('Este correo ya está en uso (RN-01)');
    }

    const passwordHash = await bcrypt.hash(
      dto.password,
      parseInt(process.env.BCRYPT_SALT_ROUNDS || '12', 10),
    );

    const factory: UserFactory =
      dto.role === 'usuario' ? this.standardUserFactory : this.expertFactory;

    const user = await factory.register({ ...dto, passwordHash });
    await this.mailService.sendVerification(user.email);
    return { message: 'Cuenta creada. Revisa tu correo para verificar.' };
  }

  async loginWithEmail(email: string, password: string) {
    this.authContext.setStrategy(this.emailStrategy);
    const result = await this.authContext.execute({ email, password });
    return this.sessionManager.createSession(result.userId, result.role);
  }

  async loginWithGoogle(googleCredentials: Credentials) {
    this.authContext.setStrategy(this.googleAdapter);
    const result = await this.authContext.execute(googleCredentials);
    return this.sessionManager.createSession(result.userId, result.role);
  }

  async loginWithMeta(metaCredentials: Credentials) {
    this.authContext.setStrategy(this.metaAdapter);
    const result = await this.authContext.execute(metaCredentials);
    return this.sessionManager.createSession(result.userId, result.role);
  }

  async logout(token: string) {
    await this.sessionManager.clearSession(token);
    return { message: 'Sesión cerrada correctamente.' };
  }

  async requestPasswordReset(email: string) {
    const user = await this.userRepo.findByEmail(email);
    if (!user) {
      return { message: 'Si el correo existe, recibirás un enlace.' };
    }

    if (user.authProvider !== 'email') {
      return {
        message: 'Gestiona tu contraseña desde el proveedor externo.',
      };
    }

    const token = crypto.randomBytes(32).toString('hex');
    const expiryMinutes = parseInt(
      process.env.PASSWORD_RESET_EXPIRY_MINUTES || '30',
      10,
    );
    const expiresAt = new Date(Date.now() + expiryMinutes * 60 * 1000);
    await this.userRepo.saveResetToken(user.id!, token, expiresAt);
    await this.mailService.sendPasswordReset(email, token);
    return { message: 'Si el correo existe, recibirás un enlace.' };
  }

  async confirmPasswordReset(token: string, newPassword: string) {
    const resetRecord = await this.userRepo.findResetToken(token);
    if (!resetRecord || resetRecord.expiresAt < new Date()) {
      throw new ValidationException('Token inválido o expirado');
    }

    const passwordHash = await bcrypt.hash(
      newPassword,
      parseInt(process.env.BCRYPT_SALT_ROUNDS || '12', 10),
    );
    await this.userRepo.updatePassword(resetRecord.userId, passwordHash);
    await this.userRepo.invalidateResetToken(token);
    return { message: 'Contraseña actualizada correctamente.' };
  }

  getGoogleAuthUrl(): string {
    const clientId = process.env.GOOGLE_CLIENT_ID ?? 'your_google_client_id';
    const redirectUri = encodeURIComponent(
      process.env.GOOGLE_CALLBACK_URL ?? 'http://localhost:3000/auth/google/callback',
    );
    return `https://accounts.google.com/o/oauth2/v2/auth?client_id=${clientId}&redirect_uri=${redirectUri}&response_type=code&scope=openid%20email%20profile`;
  }

  getMetaAuthUrl(): string {
    const appId = process.env.META_APP_ID ?? 'your_meta_app_id';
    const redirectUri = encodeURIComponent(
      process.env.META_CALLBACK_URL ?? 'http://localhost:3000/auth/meta/callback',
    );
    return `https://www.facebook.com/v18.0/dialog/oauth?client_id=${appId}&redirect_uri=${redirectUri}&scope=email,public_profile`;
  }
}
