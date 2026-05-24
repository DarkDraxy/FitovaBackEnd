"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AuthModule = void 0;
const common_1 = require("@nestjs/common");
const jwt_1 = require("@nestjs/jwt");
const config_1 = require("@nestjs/config");
const typeorm_1 = require("@nestjs/typeorm");
const auth_controller_1 = require("./auth.controller");
const auth_service_1 = require("./auth.service");
const auth_context_1 = require("./auth.context");
const email_auth_strategy_1 = require("./strategies/email-auth.strategy");
const google_auth_adapter_1 = require("./strategies/google-auth.adapter");
const meta_auth_adapter_1 = require("./strategies/meta-auth.adapter");
const session_manager_1 = require("./session/session-manager");
const session_repository_1 = require("./repositories/session.repository");
const session_entity_1 = require("./entities/session.entity");
const auth_guard_1 = require("../common/guards/auth.guard");
const users_module_1 = require("../users/users.module");
let AuthModule = class AuthModule {
};
exports.AuthModule = AuthModule;
exports.AuthModule = AuthModule = __decorate([
    (0, common_1.Module)({
        imports: [
            (0, common_1.forwardRef)(() => users_module_1.UsersModule),
            typeorm_1.TypeOrmModule.forFeature([session_entity_1.SessionEntity]),
            jwt_1.JwtModule.registerAsync({
                imports: [config_1.ConfigModule],
                inject: [config_1.ConfigService],
                useFactory: (config) => ({
                    secret: config.get('JWT_SECRET', 'super_secret_key_change_in_production'),
                    signOptions: {
                        expiresIn: config.get('JWT_EXPIRES_IN', '7d'),
                    },
                }),
            }),
        ],
        controllers: [auth_controller_1.AuthController],
        providers: [
            auth_service_1.AuthService,
            auth_context_1.AuthContext,
            email_auth_strategy_1.EmailAuthStrategy,
            google_auth_adapter_1.GoogleAuthAdapter,
            meta_auth_adapter_1.MetaAuthAdapter,
            session_repository_1.SessionRepository,
            session_manager_1.SessionManager,
            auth_guard_1.AuthGuard,
        ],
        exports: [auth_service_1.AuthService, jwt_1.JwtModule, session_manager_1.SessionManager, auth_guard_1.AuthGuard],
    })
], AuthModule);
//# sourceMappingURL=auth.module.js.map