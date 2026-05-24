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
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.UserRepository = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const user_entity_1 = require("../entities/user.entity");
let UserRepository = class UserRepository {
    constructor(userOrm, resetOrm) {
        this.userOrm = userOrm;
        this.resetOrm = resetOrm;
    }
    toDomain(entity) {
        return {
            id: entity.id,
            email: entity.email,
            passwordHash: entity.passwordHash,
            role: entity.role,
            status: entity.status,
            permissions: entity.permissions?.length ? entity.permissions : [],
            authProvider: entity.authProvider,
            name: entity.name,
            createdAt: entity.createdAt,
        };
    }
    toEntity(user) {
        return {
            id: user.id,
            email: user.email,
            passwordHash: user.passwordHash,
            role: user.role,
            status: user.status,
            permissions: user.permissions,
            authProvider: user.authProvider ?? 'email',
            name: user.name,
            createdAt: user.createdAt,
        };
    }
    async findById(id) {
        const entity = await this.userOrm.findOneBy({ id });
        return entity ? this.toDomain(entity) : null;
    }
    async findByRole(role) {
        const entities = await this.userOrm.findBy({ role });
        return entities.map((e) => this.toDomain(e));
    }
    async findByEmail(email) {
        const entity = await this.userOrm.findOneBy({ email });
        return entity ? this.toDomain(entity) : null;
    }
    async save(user) {
        const saved = await this.userOrm.save(this.toEntity(user));
        return this.toDomain(saved);
    }
    async delete(id) {
        await this.userOrm.delete(id);
    }
    async updatePassword(id, passwordHash) {
        await this.userOrm.update(id, { passwordHash });
    }
    async saveResetToken(userId, token, expiresAt) {
        await this.resetOrm.save({ userId, token, expiresAt });
    }
    async findResetToken(token) {
        const record = await this.resetOrm.findOneBy({ token });
        if (!record)
            return null;
        return { userId: record.userId, expiresAt: record.expiresAt };
    }
    async invalidateResetToken(token) {
        await this.resetOrm.delete({ token });
    }
};
exports.UserRepository = UserRepository;
exports.UserRepository = UserRepository = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(user_entity_1.UserEntity)),
    __param(1, (0, typeorm_1.InjectRepository)(user_entity_1.PasswordResetTokenEntity)),
    __metadata("design:paramtypes", [typeorm_2.Repository,
        typeorm_2.Repository])
], UserRepository);
//# sourceMappingURL=user.repository.js.map