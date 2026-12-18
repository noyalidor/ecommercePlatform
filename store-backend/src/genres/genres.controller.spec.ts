import { Test, TestingModule } from '@nestjs/testing';
import { GenresController } from './genres.controller';
import { GenresService } from './genres.service';

describe('GenresController', () => {
  let controller: GenresController;
  let genresService: { getAllGenres: jest.Mock };

  beforeEach(async () => {
    genresService = { getAllGenres: jest.fn() };
    const module: TestingModule = await Test.createTestingModule({
      controllers: [GenresController],
      providers: [{ provide: GenresService, useValue: genresService }],
    }).compile();

    controller = module.get<GenresController>(GenresController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });

  it('returns all genres via GenresService', async () => {
    genresService.getAllGenres.mockResolvedValue([{ id: 1, name: 'Fiction' }]);
    await expect(controller.getAllGenres()).resolves.toEqual([{ id: 1, name: 'Fiction' }]);
  });
});
