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
} from '@nestjs/common';
import { AuthService } from './auth.service';
import { SignInDto } from './dto/sign-in.dto';
import { AuthGuard } from './guards/auth.guards';
import { AuthGuard as PassportAuthGuard } from '@nestjs/passport';
@Controller('auth')
export class AuthController {
  constructor(private authService: AuthService) {}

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

  @Get('')
  @UseGuards(PassportAuthGuard('google'))
  async googleAuth() {
    // Redirect to Google
  }

  @Get('google-redirect')
  @UseGuards(PassportAuthGuard('google'))
  async googleAuthRedirect(@Request() req, @Res() res) {
    const user = await this.authService.findGoogleUser(req.user.email);
    if (!user) {
      return res.redirect(
        `http://localhost:5173/auth/google/callback?error=user_not_found`,
      );
    }
    const result = await this.authService.googleSignIn(user);

    const encodeUser = encodeURIComponent(JSON.stringify(result.user));

    return res.redirect(
      `http://localhost:5173/auth/google/callback?token=${result.access_token}&user=${encodeUser}`,
    );
  }
}
