"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.MailService = void 0;
const common_1 = require("@nestjs/common");
const nodemailer = require("nodemailer");
let MailService = class MailService {
    constructor() {
        this.transporter = nodemailer.createTransport({
            host: process.env.SMTP_HOST,
            port: parseInt(process.env.SMTP_PORT || '587', 10),
            auth: {
                user: process.env.SMTP_USER,
                pass: process.env.SMTP_PASS,
            },
        });
    }
    async sendVerification(email) {
        await this.send(email, 'Verifica tu cuenta Fitova', 'Gracias por registrarte en Fitova. Verifica tu correo para activar tu cuenta.');
    }
    async sendPasswordReset(email, token) {
        await this.send(email, 'Recuperación de contraseña Fitova', `Usa este token para restablecer tu contraseña: ${token}`);
    }
    async send(to, subject, text) {
        if (!process.env.SMTP_HOST || process.env.SMTP_HOST.includes('mailtrap.io')) {
            console.log(`[MailService] ${subject} -> ${to}: ${text}`);
            return;
        }
        try {
            await this.transporter.sendMail({
                from: process.env.SMTP_FROM || 'no-reply@fitova.com',
                to,
                subject,
                text,
            });
        }
        catch (error) {
            console.warn('[MailService] No se pudo enviar el correo (la cuenta se creó igualmente):', error instanceof Error ? error.message : error);
        }
    }
};
exports.MailService = MailService;
exports.MailService = MailService = __decorate([
    (0, common_1.Injectable)()
], MailService);
//# sourceMappingURL=mail.service.js.map