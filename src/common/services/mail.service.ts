import { Injectable } from '@nestjs/common';
import * as nodemailer from 'nodemailer';
import { IUser } from '../../users/interfaces/user.interface';

@Injectable()
export class MailService {
  private transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: parseInt(process.env.SMTP_PORT || '587', 10),
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASS,
    },
  });

  async sendVerification(email: string): Promise<void> {
    await this.send(
      email,
      'Verifica tu cuenta Fitova',
      'Gracias por registrarte en Fitova. Verifica tu correo para activar tu cuenta.',
    );
  }

  async sendPasswordReset(email: string, token: string): Promise<void> {
    await this.send(
      email,
      'Recuperación de contraseña Fitova',
      `Usa este token para restablecer tu contraseña: ${token}`,
    );
  }

  private async send(to: string, subject: string, text: string): Promise<void> {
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
    } catch (error) {
      console.warn(
        '[MailService] No se pudo enviar el correo (la cuenta se creó igualmente):',
        error instanceof Error ? error.message : error,
      );
    }
  }
}
