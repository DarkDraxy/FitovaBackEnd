import { AuthService } from './auth.service';
import { ForgotPasswordDto, LoginDto, OAuthCallbackDto, RegisterDto, ResetPasswordDto } from './dto/auth.dto';
export declare class AuthController {
    private readonly authService;
    constructor(authService: AuthService);
    register(dto: RegisterDto): Promise<{
        message: string;
    }>;
    login(dto: LoginDto): Promise<import("./interfaces/session-manager.interface").SessionResult>;
    googleRedirect(): {
        url: string;
        statusCode: number;
    };
    getGoogleAuthUrl(): {
        url: string;
    };
    googleLogin(dto: OAuthCallbackDto): Promise<import("./interfaces/session-manager.interface").SessionResult>;
    googleCallback(dto: OAuthCallbackDto): Promise<import("./interfaces/session-manager.interface").SessionResult>;
    metaRedirect(): {
        url: string;
        statusCode: number;
    };
    getMetaAuthUrl(): {
        url: string;
    };
    metaLogin(dto: OAuthCallbackDto): Promise<import("./interfaces/session-manager.interface").SessionResult>;
    metaCallback(dto: OAuthCallbackDto): Promise<import("./interfaces/session-manager.interface").SessionResult>;
    logout(authorization?: string): Promise<{
        message: string;
    }>;
    forgotPassword(dto: ForgotPasswordDto): Promise<{
        message: string;
    }>;
    resetPassword(dto: ResetPasswordDto): Promise<{
        message: string;
    }>;
}
