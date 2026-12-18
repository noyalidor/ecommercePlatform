import { Test, TestingModule } from '@nestjs/testing';
import { getRepositoryToken } from '@nestjs/typeorm';
import { GenresService } from './genres.service';
import { Genre } from './entities/genre.entity';

describe('GenresService', () => {
  let service: GenresService;
  let repo: { find: jest.Mock };

  beforeEach(async () => {
    repo = { find: jest.fn() };
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        GenresService,
        { provide: getRepositoryToken(Genre), useValue: repo },
      ],
    }).compile();

    service = module.get<GenresService>(GenresService);
  });

  it('returns all genres', async () => {
    const genres = [{ id: 1, name: 'Fiction' }, { id: 2, name: 'Fantasy' }];
    repo.find.mockResolvedValue(genres);
    await expect(service.getAllGenres()).resolves.toEqual(genres);
  });
});
