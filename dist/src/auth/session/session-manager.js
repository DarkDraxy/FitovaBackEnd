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
exports.SessionManager = void 0;
const common_1 = require("@nestjs/common");
const jwt_1 = require("@nestjs/jwt");
const crypto_1 = require("crypto");
const session_repository_1 = require("../repositories/session.repository");
let SessionManager = class SessionManager {
    constructor(sessionRepo, jwtService) {
        this.sessionRepo = sessionRepo;
        this.jwtService = jwtService;
        this.activityCache = new Map();
    }
    async createSession(userId, role) {
        const sessionId = (0, crypto_1.randomUUID)();
        const expiresIn = process.env.JWT_EXPIRES_IN ?? '7d';
        const token = this.jwtService.sign({ userId, role, sessionId }, { expiresIn: expiresIn });
        const expiresAt = this.resolveExpiryDate(expiresIn);
        const now = new Date();
        await this.sessionRepo.save({
            id: sessionId,
            userId,
            role,
            token,
            expiresAt,
            lastActivityAt: now,
            revoked: false,
        });
        this.activityCache.set(sessionId, now);
        return { token, userId, role, sessionId };
    }
    async validateSession(sessionId, token) {
        const session = await this.sessionRepo.findById(sessionId);
        if (!session || session.revoked || session.token !== token) {
            return false;
        }
        const now = new Date();
        if (session.expiresAt <= now) {
            return false;
        }
        const inactivityMs = parseInt(process.env.SESSION_INACTIVITY_MINUTES || '30', 10) * 60 * 1000;
        const lastActivity = this.activityCache.get(sessionId) ?? session.lastActivityAt;
        if (now.getTime() - lastActivity.getTime() > inactivityMs) {
            await this.sessionRepo.revoke(sessionId);
            this.activityCache.delete(sessionId);
            return false;
        }
        return true;
    }
    async touchSession(sessionId) {
        const now = new Date();
        this.activityCache.set(sessionId, now);
        await this.sessionRepo.touch(sessionId);
    }
    async clearSession(token) {
        const session = await this.sessionRepo.findByToken(token);
        if (session) {
            await this.sessionRepo.revoke(session.id);
            this.activityCache.delete(session.id);
        }
    }
    resolveExpiryDate(expiresIn) {
        const match = expiresIn.match(/^(\d+)([dhms])$/);
        if (!match) {
            return new Date(Date.now() + 7 * 24 * 60 * 60 * 1000);
        }
        const value = parseInt(match[1], 10);
        const unit = match[2];
        const multipliers = {
            d: 24 * 60 * 60 * 1000,
            h: 60 * 60 * 1000,
            m: 60 * 1000,
            s: 1000,
        };
        return new Date(Date.now() + value * multipliers[unit]);
    }
};
exports.SessionManager = SessionManager;
exports.SessionManager = SessionManager = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [session_repository_1.SessionRepository,
        jwt_1.JwtService])
], SessionManager);
//# sourceMappingURL=session-manager.js.map