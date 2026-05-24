import { Module, forwardRef } from '@nestjs/common';
import { JwtModule } from '@nestjs/jwt';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AuthController } from './auth.controller';
import { AuthService } from './auth.service';
import { AuthContext } from './auth.context';
import { EmailAuthStrategy } from './strategies/email-auth.strategy';
import { GoogleAuthAdapter } from './strategies/google-auth.adapter';
import { MetaAuthAdapter } from './strategies/meta-auth.adapter';
import { SessionManager } from './session/session-manager';
import { SessionRepository } from './repositories/session.repository';
import { SessionEntity } from './entities/session.entity';
import { AuthGuard } from '../common/guards/auth.guard';
import { UsersModule } from '../users/users.module';

@Module({
  imports: [
    forwardRef(() => UsersModule),
    TypeOrmModule.forFeature([SessionEntity]),
    JwtModule.registerAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (config: ConfigService) => ({
        secret: config.get<string>(
          'JWT_SECRET',
          'super_secret_key_change_in_production',
        ),
        signOptions: {
          expiresIn: config.get<string>('JWT_EXPIRES_IN', '7d') as `${number}d`,
        },
      }),
    }),
  ],
  controllers: [AuthController],
  providers: [
    AuthService,
    AuthContext,
    EmailAuthStrategy,
    GoogleAuthAdapter,
    MetaAuthAdapter,
    SessionRepository,
    SessionManager,
    AuthGuard,
  ],
  exports: [AuthService, JwtModule, SessionManager, AuthGuard],
})
export class AuthModule {}
