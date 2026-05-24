import { CanActivate, ExecutionContext } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { SessionManager } from '../../auth/session/session-manager';
export declare class AuthGuard implements CanActivate {
    private readonly jwtService;
    private readonly sessionManager;
    constructor(jwtService: JwtService, sessionManager: SessionManager);
    canActivate(context: ExecutionContext): Promise<boolean>;
}
