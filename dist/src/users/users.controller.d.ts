import { UsersService } from './users.service';
export declare class UsersController {
    private readonly usersService;
    constructor(usersService: UsersService);
    getProfile(user: {
        userId: string;
    }): Promise<import("./interfaces/user.interface").IUser | null>;
    findOne(id: string): Promise<import("./interfaces/user.interface").IUser | null>;
}
