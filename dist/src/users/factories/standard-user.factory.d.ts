import { UserFactory } from './user.factory';
import { IUser, RegisterDTO } from '../interfaces/user.interface';
import { UserRepository } from '../repositories/user.repository';
export declare class StandardUserFactory extends UserFactory {
    constructor(userRepo: UserRepository);
    create(data: RegisterDTO): IUser;
}
