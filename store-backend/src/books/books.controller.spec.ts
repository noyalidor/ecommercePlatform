import { Test, TestingModule } from '@nestjs/testing';
import { JwtService } from '@nestjs/jwt';
import { BooksController } from './books.controller';
import { BooksService } from './books.service';
import { AuthGuard } from 'src/auth/guards/auth.guards';
import { RolesGuard } from 'src/auth/guards/role.guards';

describe('BooksController', () => {
  let controller: BooksController;
  let booksService: { getAllBooks: jest.Mock; getBookById: jest.Mock };

  beforeEach(async () => {
    booksService = { getAllBooks: jest.fn(), getBookById: jest.fn() };
    const module: TestingModule = await Test.createTestingModule({
      controllers: [BooksController],
      providers: [
        { provide: BooksService, useValue: booksService },
        { provide: JwtService, useValue: { verifyAsync: jest.fn() } },
      ],
    })
      .overrideGuard(AuthGuard)
      .useValue({ canActivate: () => true })
      .overrideGuard(RolesGuard)
      .useValue({ canActivate: () => true })
      .compile();

    controller = module.get<BooksController>(BooksController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });

  it('returns all books via BooksService', async () => {
    booksService.getAllBooks.mockResolvedValue([{ id: 1, title: 'Dune' }]);
    await expect(controller.getAllBooks()).resolves.toEqual([{ id: 1, title: 'Dune' }]);
  });
});
