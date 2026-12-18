import {
  Body,
  Controller,
  Get,
  HttpCode,
  HttpStatus,
  Post,
  UseGuards,
  Request,
  UsePipes,
  ValidationPipe,
  UnauthorizedException,
  Res,
  CanActivate,
  ExecutionContext,
  Injectable,
} from '@nestjs/common';
import { AuthService } from './auth.service';
import { SignInDto } from './dto/sign-in.dto';
import { AuthGuard } from './guards/auth.guards';
import { AuthGuard as PassportAuthGuard } from '@nestjs/passport';
import { googleEnabled } from './google-enabled';
import { Response } from 'express';

@Injectable()
class GoogleConfiguredGuard implements CanActivate {
  canActivate(context: ExecutionContext): boolean {
    if (googleEnabled) {
      return true;
    }
    const response = context.switchToHttp().getResponse<Response>();
    response.redirect('/auth?google=unavailable');
    return false;
  }
}

@Controller('auth')
export class AuthController {
  constructor(private authService: AuthService) {}

  @Get('providers')
  providers() {
    return { google: googleEnabled };
  }

  @HttpCode(HttpStatus.OK)
  @UsePipes(new ValidationPipe())
  @Post('login')
  async signIn(@Body() { email, password }: SignInDto) {
    const result = await this.authService.signIn(email, password);

    if (!result) {
      throw new UnauthorizedException('Invalid email or password');
    }

    return result;
  }

  @UseGuards(AuthGuard)
  @Get('profile')
  getProfile(@Request() req) {
    return req.user;
  }

  @Get('google')
  @UseGuards(GoogleConfiguredGuard, PassportAuthGuard('google'))
  async googleAuth() {
    // Redirect to Google
  }

  @Get('google-redirect')
  @UseGuards(GoogleConfiguredGuard, PassportAuthGuard('google'))
  async googleAuthRedirect(@Request() req, @Res() res: Response) {
    const user = await this.authService.findGoogleUser(req.user.email);
    if (!user) {
      return res.redirect('/auth/google/callback?error=user_not_found');
    }
    const result = await this.authService.googleSignIn(user);
    const secure = req.secure || req.headers['x-forwarded-proto'] === 'https';

    res.cookie('_auth', result.access_token, {
      httpOnly: false,
      sameSite: 'lax',
      secure,
      path: '/',
    });

    return res.redirect('/auth/google/callback');
  }
}
