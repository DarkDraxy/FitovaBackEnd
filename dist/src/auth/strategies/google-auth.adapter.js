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
exports.GoogleAuthAdapter = void 0;
const common_1 = require("@nestjs/common");
const google_sdk_1 = require("../external/google.sdk");
const user_repository_1 = require("../../users/repositories/user.repository");
const uuid_1 = require("uuid");
let GoogleAuthAdapter = class GoogleAuthAdapter {
    constructor(userRepo) {
        this.userRepo = userRepo;
    }
    async login(credentials) {
        const googleResponse = await google_sdk_1.GoogleSDK.signIn({
            clientId: credentials.clientId ?? process.env.GOOGLE_CLIENT_ID,
            scope: 'openid email profile',
            idToken: credentials.idToken,
        });
        let user = await this.userRepo.findByEmail(googleResponse.email);
        if (!user) {
            user = await this.userRepo.save({
                id: (0, uuid_1.v4)(),
                email: googleResponse.email,
                role: 'usuario',
                status: 'activo',
                permissions: ['read:own', 'write:own'],
                authProvider: 'google',
                createdAt: new Date(),
            });
        }
        return { userId: user.id, role: user.role };
    }
};
exports.GoogleAuthAdapter = GoogleAuthAdapter;
exports.GoogleAuthAdapter = GoogleAuthAdapter = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [user_repository_1.UserRepository])
], GoogleAuthAdapter);
//# sourceMappingURL=google-auth.adapter.js.map