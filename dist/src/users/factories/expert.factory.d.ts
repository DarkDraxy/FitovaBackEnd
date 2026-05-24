import { UserFactory } from './user.factory';
import { IUser, RegisterDTO } from '../interfaces/user.interface';
import { AdminNotificationService } from '../../common/services/admin-notification.service';
import { UserRepository } from '../repositories/user.repository';
export declare class ExpertFactory extends UserFactory {
    private readonly adminNotification;
    constructor(userRepo: UserRepository, adminNotification: AdminNotificationService);
    create(data: RegisterDTO): IUser;
}
