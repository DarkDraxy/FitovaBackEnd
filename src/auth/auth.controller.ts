import {
  Body,
  Controller,
  Get,
  Headers,
  HttpCode,
  Post,
  Redirect,
} from '@nestjs/common';
import { AuthService } from './auth.service';
import {
  ForgotPasswordDto,
  LoginDto,
  OAuthCallbackDto,
  RegisterDto,
  ResetPasswordDto,
} from './dto/auth.dto';

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post('register')
  register(@Body() dto: RegisterDto) {
    return this.authService.registerWithEmail(dto);
  }

  @Post('login')
  @HttpCode(200)
  login(@Body() dto: LoginDto) {
    return this.authService.loginWithEmail(dto.email, dto.password);
  }

  @Get('google')
  @Redirect()
  googleRedirect() {
    return {
      url: this.authService.getGoogleAuthUrl(),
      statusCode: 302,
    };
  }

  @Get('google/url')
  getGoogleAuthUrl() {
    return { url: this.authService.getGoogleAuthUrl() };
  }

  @Post('google')
  @HttpCode(200)
  googleLogin(@Body() dto: OAuthCallbackDto) {
    return this.authService.loginWithGoogle({ idToken: dto.token });
  }

  @Post('google/callback')
  @HttpCode(200)
  googleCallback(@Body() dto: OAuthCallbackDto) {
    return this.authService.loginWithGoogle({ idToken: dto.token });
  }

  @Get('meta')
  @Redirect()
  metaRedirect() {
    return {
      url: this.authService.getMetaAuthUrl(),
      statusCode: 302,
    };
  }

  @Get('meta/url')
  getMetaAuthUrl() {
    return { url: this.authService.getMetaAuthUrl() };
  }

  @Post('meta')
  @HttpCode(200)
  metaLogin(@Body() dto: OAuthCallbackDto) {
    return this.authService.loginWithMeta({ accessToken: dto.token });
  }

  @Post('meta/callback')
  @HttpCode(200)
  metaCallback(@Body() dto: OAuthCallbackDto) {
    return this.authService.loginWithMeta({ accessToken: dto.token });
  }

  @Post('logout')
  @HttpCode(200)
  logout(@Headers('authorization') authorization?: string) {
    const token = authorization?.replace('Bearer ', '') ?? '';
    return this.authService.logout(token);
  }

  @Post('forgot-password')
  @HttpCode(200)
  forgotPassword(@Body() dto: ForgotPasswordDto) {
    return this.authService.requestPasswordReset(dto.email);
  }

  @Post('reset-password')
  @HttpCode(200)
  resetPassword(@Body() dto: ResetPasswordDto) {
    return this.authService.confirmPasswordReset(dto.token, dto.newPassword);
  }
}
