import { Test, TestingModule } from '@nestjs/testing';
import { getRepositoryToken } from '@nestjs/typeorm';
import { CategoriesService } from './categories.service';
import { Category } from './entities/category.entity';

describe('CategoriesService', () => {
  let service: CategoriesService;
  let repo: { find: jest.Mock; findOne: jest.Mock };

  beforeEach(async () => {
    repo = { find: jest.fn(), findOne: jest.fn() };
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        CategoriesService,
        { provide: getRepositoryToken(Category), useValue: repo },
      ],
    }).compile();

    service = module.get<CategoriesService>(CategoriesService);
  });

  it('returns all categories', async () => {
    const categories = [{ id: 1, name: 'Adult' }];
    repo.find.mockResolvedValue(categories);
    await expect(service.getAllCategories()).resolves.toEqual(categories);
  });

  it('returns a category with its books', async () => {
    const category = { id: 1, name: 'Adult', books: [{ id: 1, title: 'Dune' }] };
    repo.findOne.mockResolvedValue(category);
    await expect(service.getCategoryBooks(1)).resolves.toEqual(category);
    expect(repo.findOne).toHaveBeenCalledWith({
      where: { id: 1 },
      relations: ['books'],
    });
  });
});
