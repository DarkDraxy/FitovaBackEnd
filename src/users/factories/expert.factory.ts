import { Injectable } from '@nestjs/common';
import { UserFactory } from './user.factory';
import { IUser, RegisterDTO } from '../interfaces/user.interface';
import { Nutricionista } from '../entities/nutritionist.entity';
import { Entrenador } from '../entities/trainer.entity';
import { AdminNotificationService } from '../../common/services/admin-notification.service';
import { UserRepository } from '../repositories/user.repository';

@Injectable()
export class ExpertFactory extends UserFactory {
  constructor(
    userRepo: UserRepository,
    private readonly adminNotification: AdminNotificationService,
  ) {
    super(userRepo);
  }

  create(data: RegisterDTO): IUser {
    const expert =
      data.role === 'nutricionista'
        ? new Nutricionista({ ...data, status: 'pendiente_verificacion' })
        : new Entrenador({ ...data, status: 'pendiente_verificacion' });

    this.adminNotification.notifyPendingVerification(expert);
    return expert;
  }
}
