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
exports.SessionRepository = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const session_entity_1 = require("../entities/session.entity");
let SessionRepository = class SessionRepository {
    constructor(orm) {
        this.orm = orm;
    }
    save(session) {
        return this.orm.save(session);
    }
    findById(id) {
        return this.orm.findOneBy({ id });
    }
    findByToken(token) {
        return this.orm.findOneBy({ token, revoked: false });
    }
    async revoke(id) {
        await this.orm.update(id, { revoked: true });
    }
    async revokeByToken(token) {
        await this.orm.update({ token }, { revoked: true });
    }
    async touch(id) {
        await this.orm.update(id, { lastActivityAt: new Date() });
    }
    async deleteExpired() {
        await this.orm.delete({ expiresAt: (0, typeorm_2.LessThan)(new Date()) });
    }
};
exports.SessionRepository = SessionRepository;
exports.SessionRepository = SessionRepository = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(session_entity_1.SessionEntity)),
    __metadata("design:paramtypes", [typeorm_2.Repository])
], SessionRepository);
//# sourceMappingURL=session.repository.js.map