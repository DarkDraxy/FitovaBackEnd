import { Injectable } from '@nestjs/common';
import { IUser } from '../../users/interfaces/user.interface';

@Injectable()
export class AdminNotificationService {
  notifyPendingVerification(expert: IUser): void {
    console.log(
      `[AdminNotification] Experto pendiente de verificación: ${expert.email} (${expert.role})`,
    );
  }
}
