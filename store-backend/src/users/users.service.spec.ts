import { Test, TestingModule } from '@nestjs/testing';
import { getRepositoryToken } from '@nestjs/typeorm';
import { NotFoundException } from '@nestjs/common';
import { UsersService } from './users.service';
import { User } from './entities/user.entity';
import { Role } from './role.enum';
import { comparePassword } from 'src/utils/bcrypt';

describe('UsersService', () => {
  let service: UsersService;
  let repo: {
    create: jest.Mock;
    save: jest.Mock;
    find: jest.Mock;
    findOne: jest.Mock;
    remove: jest.Mock;
  };

  beforeEach(async () => {
    repo = {
      create: jest.fn((data) => data),
      save: jest.fn((data) => Promise.resolve({ id: 1, ...data })),
      find: jest.fn(),
      findOne: jest.fn(),
      remove: jest.fn(),
    };

    const module: TestingModule = await Test.createTestingModule({
      providers: [
        UsersService,
        { provide: getRepositoryToken(User), useValue: repo },
      ],
    }).compile();

    service = module.get<UsersService>(UsersService);
  });

  it('registers a new user with hashed password and default User role', async () => {
    const created = await service.registerNewUser({
      firstName: 'Dana',
      lastName: 'Levi',
      email: 'dana@example.com',
      password: 'MyPassword1!',
    });

    expect(created.role).toBe(Role.User);
    expect(created.password).not.toBe('MyPassword1!');
    expect(comparePassword('MyPassword1!', created.password)).toBe(true);
    expect(repo.save).toHaveBeenCalledTimes(1);
  });

  it('updates user fields and blocks role change unless allowRoleChange is true', async () => {
    const existing = {
      id: 2,
      firstName: 'Old',
      lastName: 'Name',
      email: 'old@example.com',
      password: 'hash',
      role: Role.User,
    };
    repo.findOne.mockResolvedValue({ ...existing });

    const updated = await service.updateUser(2, {
      firstName: 'New',
      role: Role.Admin,
    });
    expect(updated.firstName).toBe('New');
    expect(updated.role).toBe(Role.User);

    repo.findOne.mockResolvedValue({ ...existing });
    const promoted = await service.updateUser(2, { role: Role.Admin }, true);
    expect(promoted.role).toBe(Role.Admin);
  });

  it('throws NotFoundException when updating a non-existent user', async () => {
    repo.findOne.mockResolvedValue(null);
    await expect(service.updateUser(999, { firstName: 'X' })).rejects.toThrow(
      NotFoundException,
    );
  });

  it('deletes an existing user and throws NotFoundException when missing', async () => {
    const user = { id: 3, email: 'del@example.com' };
    repo.findOne.mockResolvedValueOnce(user);
    repo.remove.mockResolvedValueOnce(user);

    await expect(service.deleteUser(3)).resolves.toEqual(user);

    repo.findOne.mockResolvedValueOnce(null);
    await expect(service.deleteUser(999)).rejects.toThrow(NotFoundException);
  });
});
