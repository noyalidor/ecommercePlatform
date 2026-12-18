import { Test, TestingModule } from '@nestjs/testing';
import { getRepositoryToken } from '@nestjs/typeorm';
import { NotFoundException } from '@nestjs/common';
import { BooksService } from './books.service';
import { Book } from './entities/book.entity';

describe('BooksService', () => {
  let service: BooksService;
  let repo: {
    save: jest.Mock;
    find: jest.Mock;
    findOne: jest.Mock;
    remove: jest.Mock;
  };

  beforeEach(async () => {
    repo = {
      save: jest.fn((b) => Promise.resolve({ id: 10, ...b })),
      find: jest.fn(),
      findOne: jest.fn(),
      remove: jest.fn(),
    };

    const module: TestingModule = await Test.createTestingModule({
      providers: [
        BooksService,
        { provide: getRepositoryToken(Book), useValue: repo },
      ],
    }).compile();

    service = module.get<BooksService>(BooksService);
  });

  it('adds a new book and maps categoryId from DTO', async () => {
    const saved = await service.addNewBook({
      title: 'Dune',
      author: 'Frank Herbert',
      description: 'Sci-fi classic',
      price: 19.99,
      imageUrl: '/images/dune.jpg',
      categoryId: 1,
    } as any);

    expect(repo.save).toHaveBeenCalledWith(
      expect.objectContaining({ title: 'Dune', categoryId: 1, price: 19.99 }),
    );
    expect(saved.id).toBe(10);
  });

  it('returns all books with category relation', async () => {
    const books = [{ id: 1, title: '1984' }];
    repo.find.mockResolvedValue(books);

    await expect(service.getAllBooks()).resolves.toEqual(books);
    expect(repo.find).toHaveBeenCalledWith({ relations: ['category'] });
  });

  it('updates an existing book and throws NotFoundException if missing', async () => {
    const book = { id: 1, title: 'Old Title', price: 10 };
    repo.findOne.mockResolvedValueOnce(book);

    const updated = await service.updateBook(1, { title: 'New Title', price: 15 } as any);
    expect(updated.title).toBe('New Title');
    expect(updated.price).toBe(15);

    repo.findOne.mockResolvedValueOnce(null);
    await expect(service.updateBook(999, { title: 'X' } as any)).rejects.toThrow(
      NotFoundException,
    );
  });

  it('removes an existing book and throws NotFoundException if missing', async () => {
    const book = { id: 1, title: '1984' };
    repo.findOne.mockResolvedValueOnce(book);
    repo.remove.mockResolvedValueOnce(book);

    await expect(service.removeBook(1)).resolves.toEqual(book);

    repo.findOne.mockResolvedValueOnce(null);
    await expect(service.removeBook(999)).rejects.toThrow(NotFoundException);
  });
});
