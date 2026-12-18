import { Test, TestingModule } from '@nestjs/testing';
import { CategoriesController } from './categories.controller';
import { CategoriesService } from './categories.service';

describe('CategoriesController', () => {
  let controller: CategoriesController;
  let categoriesService: { getAllCategories: jest.Mock; getCategoryBooks: jest.Mock };

  beforeEach(async () => {
    categoriesService = { getAllCategories: jest.fn(), getCategoryBooks: jest.fn() };
    const module: TestingModule = await Test.createTestingModule({
      controllers: [CategoriesController],
      providers: [{ provide: CategoriesService, useValue: categoriesService }],
    }).compile();

    controller = module.get<CategoriesController>(CategoriesController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });

  it('returns all categories via CategoriesService', async () => {
    categoriesService.getAllCategories.mockResolvedValue([{ id: 1, name: 'Adult' }]);
    await expect(controller.getAllCategories()).resolves.toEqual([{ id: 1, name: 'Adult' }]);
  });
});
