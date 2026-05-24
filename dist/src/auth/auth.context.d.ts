import { AuthStrategy, Credentials, AuthResult } from './interfaces/auth-strategy.interface';
export declare class AuthContext {
    private strategy;
    setStrategy(strategy: AuthStrategy): void;
    execute(credentials: Credentials): Promise<AuthResult>;
}
