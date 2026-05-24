import { RoleType } from '../../users/interfaces/user.interface';
export declare class RegisterDto {
    email: string;
    password: string;
    name: string;
    role: RoleType;
}
export declare class LoginDto {
    email: string;
    password: string;
}
export declare class ForgotPasswordDto {
    email: string;
}
export declare class ResetPasswordDto {
    token: string;
    newPassword: string;
}
export declare class OAuthCallbackDto {
    token: string;
}
