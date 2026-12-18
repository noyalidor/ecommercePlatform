import {
  forwardRef,
  Inject,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { User } from 'src/users/entities/user.entity';
import { UsersService } from 'src/users/users.service';
import { comparePassword } from 'src/utils/bcrypt';

@Injectable()
export class AuthService {
  constructor(
    @Inject(forwardRef(() => UsersService))
    private usersService: UsersService,
    private jwtService: JwtService,
  ) {}
  async signIn(email: string, pass: string): Promise<any> {
    const user: User | null = await this.usersService.getUserByEmail(email);

    if (!user || !comparePassword(pass, user.password)) {
      return null;
    }
    const payload = { sub: user.id, username: user.email, role: user.role };

    return {
      access_token: await this.jwtService.signAsync(payload),
      user: { email: user.email, role: user.role },
    };
  }

  async findGoogleUser(email: string) {
    return await this.usersService.getUserByEmail(email);
  }

  async googleSignIn(user: User): Promise<any> {
    const payload = { sub: user.id, username: user.email, role: user.role };

    return {
      access_token: await this.jwtService.signAsync(payload),
      user: { email: user.email, role: user.role },
    };
  }
}
