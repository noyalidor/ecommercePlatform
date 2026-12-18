import { Test, TestingModule } from '@nestjs/testing';
import { JwtService } from '@nestjs/jwt';
import { AuthService } from './auth.service';
import { UsersService } from 'src/users/users.service';
import { encodePassword } from 'src/utils/bcrypt';
import { Role } from 'src/users/role.enum';
import { User } from 'src/users/entities/user.entity';

describe('AuthService', () => {
  let service: AuthService;
  let usersService: { getUserByEmail: jest.Mock };
  let jwtService: { signAsync: jest.Mock };

  beforeEach(async () => {
    usersService = { getUserByEmail: jest.fn() };
    jwtService = { signAsync: jest.fn().mockResolvedValue('signed-jwt-token') };

    const module: TestingModule = await Test.createTestingModule({
      providers: [
        AuthService,
        { provide: UsersService, useValue: usersService },
        { provide: JwtService, useValue: jwtService },
      ],
    }).compile();

    service = module.get<AuthService>(AuthService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  it('returns access_token and user info on valid credentials', async () => {
    const user = {
      id: 1,
      email: 'alice@example.com',
      password: encodePassword('pass1234'),
      role: Role.User,
    } as User;
    usersService.getUserByEmail.mockResolvedValue(user);

    const result = await service.signIn('alice@example.com', 'pass1234');

    expect(jwtService.signAsync).toHaveBeenCalledWith({
      sub: 1,
      username: 'alice@example.com',
      role: Role.User,
    });
    expect(result).toEqual({
      access_token: 'signed-jwt-token',
      user: { email: 'alice@example.com', role: Role.User },
    });
  });

  it('returns null when password is invalid', async () => {
    usersService.getUserByEmail.mockResolvedValue({
      id: 1,
      email: 'alice@example.com',
      password: encodePassword('pass1234'),
      role: Role.User,
    });

    const result = await service.signIn('alice@example.com', 'wrong');
    expect(result).toBeNull();
  });

  it('returns null when user does not exist', async () => {
    usersService.getUserByEmail.mockResolvedValue(null);

    const result = await service.signIn('missing@example.com', 'pass1234');
    expect(result).toBeNull();
  });

  it('signs in a Google user with a JWT token', async () => {
    const user = { id: 5, email: 'g@example.com', role: Role.Admin } as User;
    const result = await service.googleSignIn(user);

    expect(jwtService.signAsync).toHaveBeenCalledWith({
      sub: 5,
      username: 'g@example.com',
      role: Role.Admin,
    });
    expect(result).toEqual({
      access_token: 'signed-jwt-token',
      user: { email: 'g@example.com', role: Role.Admin },
    });
  });
});
