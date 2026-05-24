import { IUser, RegisterDTO } from '../interfaces/user.interface';
import { UserRepository } from '../repositories/user.repository';
export declare abstract class UserFactory {
    protected readonly userRepo: UserRepository;
    constructor(userRepo: UserRepository);
    abstract create(data: RegisterDTO): IUser;
    register(data: RegisterDTO): Promise<IUser>;
}
