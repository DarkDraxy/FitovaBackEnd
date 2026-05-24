import { AuthStrategy, Credentials, AuthResult } from '../interfaces/auth-strategy.interface';
import { UserRepository } from '../../users/repositories/user.repository';
export declare class GoogleAuthAdapter implements AuthStrategy {
    private readonly userRepo;
    constructor(userRepo: UserRepository);
    login(credentials: Credentials): Promise<AuthResult>;
}
