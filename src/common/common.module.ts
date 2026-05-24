import { Global, Module } from '@nestjs/common';
import { MailService } from './services/mail.service';
import { AdminNotificationService } from './services/admin-notification.service';

@Global()
@Module({
  providers: [MailService, AdminNotificationService],
  exports: [MailService, AdminNotificationService],
})
export class CommonModule {}
