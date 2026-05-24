import { UserRepository } from './repositories/user.repository';
export declare class UsersService {
    private readonly userRepo;
    constructor(userRepo: UserRepository);
    findById(id: string): Promise<import("./interfaces/user.interface").IUser | null>;
}
