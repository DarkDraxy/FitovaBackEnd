import { IUser, RegisterDTO } from '../interfaces/user.interface';
import { UserRepository } from '../repositories/user.repository';

export abstract class UserFactory {
  constructor(protected readonly userRepo: UserRepository) {}

  abstract create(data: RegisterDTO): IUser;

  async register(data: RegisterDTO): Promise<IUser> {
    const user = this.create(data);
    return this.userRepo.save(user);
  }
}
