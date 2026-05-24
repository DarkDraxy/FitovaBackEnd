"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AuthService = void 0;
const common_1 = require("@nestjs/common");
const bcrypt = require("bcrypt");
const crypto = require("crypto");
const auth_context_1 = require("./auth.context");
const email_auth_strategy_1 = require("./strategies/email-auth.strategy");
const google_auth_adapter_1 = require("./strategies/google-auth.adapter");
const meta_auth_adapter_1 = require("./strategies/meta-auth.adapter");
const session_manager_1 = require("./session/session-manager");
const standard_user_factory_1 = require("../users/factories/standard-user.factory");
const expert_factory_1 = require("../users/factories/expert.factory");
const user_repository_1 = require("../users/repositories/user.repository");
const mail_service_1 = require("../common/services/mail.service");
const validation_exception_1 = require("../common/exceptions/validation.exception");
let AuthService = class AuthService {
    constructor(authContext, emailStrategy, googleAdapter, metaAdapter, standardUserFactory, expertFactory, userRepo, mailService, sessionManager) {
        this.authContext = authContext;
        this.emailStrategy = emailStrategy;
        this.googleAdapter = googleAdapter;
        this.metaAdapter = metaAdapter;
        this.standardUserFactory = standardUserFactory;
        this.expertFactory = expertFactory;
        this.userRepo = userRepo;
        this.mailService = mailService;
        this.sessionManager = sessionManager;
    }
    async registerWithEmail(dto) {
        const existing = await this.userRepo.findByEmail(dto.email);
        if (existing) {
            throw new common_1.ConflictException('Este correo ya está en uso (RN-01)');
        }
        const passwordHash = await bcrypt.hash(dto.password, parseInt(process.env.BCRYPT_SALT_ROUNDS || '12', 10));
        const factory = dto.role === 'usuario' ? this.standardUserFactory : this.expertFactory;
        const user = await factory.register({ ...dto, passwordHash });
        await this.mailService.sendVerification(user.email);
        return { message: 'Cuenta creada. Revisa tu correo para verificar.' };
    }
    async loginWithEmail(email, password) {
        this.authContext.setStrategy(this.emailStrategy);
        const result = await this.authContext.execute({ email, password });
        return this.sessionManager.createSession(result.userId, result.role);
    }
    async loginWithGoogle(googleCredentials) {
        this.authContext.setStrategy(this.googleAdapter);
        const result = await this.authContext.execute(googleCredentials);
        return this.sessionManager.createSession(result.userId, result.role);
    }
    async loginWithMeta(metaCredentials) {
        this.authContext.setStrategy(this.metaAdapter);
        const result = await this.authContext.execute(metaCredentials);
        return this.sessionManager.createSession(result.userId, result.role);
    }
    async logout(token) {
        await this.sessionManager.clearSession(token);
        return { message: 'Sesión cerrada correctamente.' };
    }
    async requestPasswordReset(email) {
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
        const expiryMinutes = parseInt(process.env.PASSWORD_RESET_EXPIRY_MINUTES || '30', 10);
        const expiresAt = new Date(Date.now() + expiryMinutes * 60 * 1000);
        await this.userRepo.saveResetToken(user.id, token, expiresAt);
        await this.mailService.sendPasswordReset(email, token);
        return { message: 'Si el correo existe, recibirás un enlace.' };
    }
    async confirmPasswordReset(token, newPassword) {
        const resetRecord = await this.userRepo.findResetToken(token);
        if (!resetRecord || resetRecord.expiresAt < new Date()) {
            throw new validation_exception_1.ValidationException('Token inválido o expirado');
        }
        const passwordHash = await bcrypt.hash(newPassword, parseInt(process.env.BCRYPT_SALT_ROUNDS || '12', 10));
        await this.userRepo.updatePassword(resetRecord.userId, passwordHash);
        await this.userRepo.invalidateResetToken(token);
        return { message: 'Contraseña actualizada correctamente.' };
    }
    getGoogleAuthUrl() {
        const clientId = process.env.GOOGLE_CLIENT_ID ?? 'your_google_client_id';
        const redirectUri = encodeURIComponent(process.env.GOOGLE_CALLBACK_URL ?? 'http://localhost:3000/auth/google/callback');
        return `https://accounts.google.com/o/oauth2/v2/auth?client_id=${clientId}&redirect_uri=${redirectUri}&response_type=code&scope=openid%20email%20profile`;
    }
    getMetaAuthUrl() {
        const appId = process.env.META_APP_ID ?? 'your_meta_app_id';
        const redirectUri = encodeURIComponent(process.env.META_CALLBACK_URL ?? 'http://localhost:3000/auth/meta/callback');
        return `https://www.facebook.com/v18.0/dialog/oauth?client_id=${appId}&redirect_uri=${redirectUri}&scope=email,public_profile`;
    }
};
exports.AuthService = AuthService;
exports.AuthService = AuthService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [auth_context_1.AuthContext,
        email_auth_strategy_1.EmailAuthStrategy,
        google_auth_adapter_1.GoogleAuthAdapter,
        meta_auth_adapter_1.MetaAuthAdapter,
        standard_user_factory_1.StandardUserFactory,
        expert_factory_1.ExpertFactory,
        user_repository_1.UserRepository,
        mail_service_1.MailService,
        session_manager_1.SessionManager])
], AuthService);
//# sourceMappingURL=auth.service.js.map