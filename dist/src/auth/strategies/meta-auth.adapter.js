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
exports.MetaAuthAdapter = void 0;
const common_1 = require("@nestjs/common");
const meta_sdk_1 = require("../external/meta.sdk");
const user_repository_1 = require("../../users/repositories/user.repository");
const uuid_1 = require("uuid");
let MetaAuthAdapter = class MetaAuthAdapter {
    constructor(userRepo) {
        this.userRepo = userRepo;
    }
    async login(credentials) {
        const metaResponse = await meta_sdk_1.MetaSDK.authenticate({
            appId: credentials.appId ?? process.env.META_APP_ID,
            permissions: ['email', 'public_profile'],
            accessToken: credentials.accessToken,
        });
        const email = metaResponse.email ?? `meta-${metaResponse.userId}@fitova.local`;
        let user = await this.userRepo.findByEmail(email);
        if (!user) {
            user = await this.userRepo.save({
                id: (0, uuid_1.v4)(),
                email,
                role: 'usuario',
                status: 'activo',
                permissions: ['read:own', 'write:own'],
                authProvider: 'meta',
                createdAt: new Date(),
            });
        }
        return { userId: user.id, role: user.role };
    }
};
exports.MetaAuthAdapter = MetaAuthAdapter;
exports.MetaAuthAdapter = MetaAuthAdapter = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [user_repository_1.UserRepository])
], MetaAuthAdapter);
//# sourceMappingURL=meta-auth.adapter.js.map