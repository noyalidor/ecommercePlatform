import { Test, TestingModule } from '@nestjs/testing';
import { JwtService } from '@nestjs/jwt';
import { UsersController } from './users.controller';
import { UsersService } from './users.service';
import { AuthGuard } from 'src/auth/guards/auth.guards';
import { RolesGuard } from 'src/auth/guards/role.guards';

describe('UsersController', () => {
  let controller: UsersController;
  let usersService: { getAllUsers: jest.Mock; registerNewUser: jest.Mock };

  beforeEach(async () => {
    usersService = { getAllUsers: jest.fn(), registerNewUser: jest.fn() };
    const module: TestingModule = await Test.createTestingModule({
      controllers: [UsersController],
      providers: [
        { provide: UsersService, useValue: usersService },
        { provide: JwtService, useValue: { verifyAsync: jest.fn() } },
      ],
    })
      .overrideGuard(AuthGuard)
      .useValue({ canActivate: () => true })
      .overrideGuard(RolesGuard)
      .useValue({ canActivate: () => true })
      .compile();

    controller = module.get<UsersController>(UsersController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });

  it('returns all users via UsersService', async () => {
    usersService.getAllUsers.mockResolvedValue([{ id: 1 }]);
    await expect(controller.getAllUsers()).resolves.toEqual([{ id: 1 }]);
  });
});
