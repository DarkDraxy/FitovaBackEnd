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
exports.EmailAuthStrategy = void 0;
const common_1 = require("@nestjs/common");
const bcrypt = require("bcrypt");
const user_repository_1 = require("../../users/repositories/user.repository");
const auth_exception_1 = require("../../common/exceptions/auth.exception");
let EmailAuthStrategy = class EmailAuthStrategy {
    constructor(userRepo) {
        this.userRepo = userRepo;
    }
    async login(credentials) {
        if (!credentials.email || !credentials.password) {
            throw new auth_exception_1.AuthException('Email y contraseña son obligatorios');
        }
        const user = await this.userRepo.findByEmail(credentials.email);
        if (!user || !user.passwordHash) {
            throw new auth_exception_1.AuthException('Credenciales inválidas');
        }
        let passwordMatch = false;
        try {
            passwordMatch = await bcrypt.compare(credentials.password, user.passwordHash);
        }
        catch {
            throw new auth_exception_1.AuthException('Credenciales inválidas');
        }
        if (!passwordMatch) {
            throw new auth_exception_1.AuthException('Credenciales inválidas');
        }
        if (user.status === 'pendiente_verificacion') {
            throw new auth_exception_1.AuthException('Cuenta pendiente de verificación (RN-21)');
        }
        return { userId: user.id, role: user.role };
    }
};
exports.EmailAuthStrategy = EmailAuthStrategy;
exports.EmailAuthStrategy = EmailAuthStrategy = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [user_repository_1.UserRepository])
], EmailAuthStrategy);
//# sourceMappingURL=email-auth.strategy.js.map