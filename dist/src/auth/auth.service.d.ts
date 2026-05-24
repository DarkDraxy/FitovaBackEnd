import { AuthContext } from './auth.context';
import { EmailAuthStrategy } from './strategies/email-auth.strategy';
import { GoogleAuthAdapter } from './strategies/google-auth.adapter';
import { MetaAuthAdapter } from './strategies/meta-auth.adapter';
import { SessionManager } from './session/session-manager';
import { StandardUserFactory } from '../users/factories/standard-user.factory';
import { ExpertFactory } from '../users/factories/expert.factory';
import { RegisterDTO } from '../users/interfaces/user.interface';
import { UserRepository } from '../users/repositories/user.repository';
import { MailService } from '../common/services/mail.service';
import { Credentials } from './interfaces/auth-strategy.interface';
export declare class AuthService {
    private readonly authContext;
    private readonly emailStrategy;
    private readonly googleAdapter;
    private readonly metaAdapter;
    private readonly standardUserFactory;
    private readonly expertFactory;
    private readonly userRepo;
    private readonly mailService;
    private readonly sessionManager;
    constructor(authContext: AuthContext, emailStrategy: EmailAuthStrategy, googleAdapter: GoogleAuthAdapter, metaAdapter: MetaAuthAdapter, standardUserFactory: StandardUserFactory, expertFactory: ExpertFactory, userRepo: UserRepository, mailService: MailService, sessionManager: SessionManager);
    registerWithEmail(dto: RegisterDTO & {
        password: string;
    }): Promise<{
        message: string;
    }>;
    loginWithEmail(email: string, password: string): Promise<import("./interfaces/session-manager.interface").SessionResult>;
    loginWithGoogle(googleCredentials: Credentials): Promise<import("./interfaces/session-manager.interface").SessionResult>;
    loginWithMeta(metaCredentials: Credentials): Promise<import("./interfaces/session-manager.interface").SessionResult>;
    logout(token: string): Promise<{
        message: string;
    }>;
    requestPasswordReset(email: string): Promise<{
        message: string;
    }>;
    confirmPasswordReset(token: string, newPassword: string): Promise<{
        message: string;
    }>;
    getGoogleAuthUrl(): string;
    getMetaAuthUrl(): string;
}
