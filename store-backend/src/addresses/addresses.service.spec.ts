import { Test, TestingModule } from '@nestjs/testing';
import { getRepositoryToken } from '@nestjs/typeorm';
import { AddressesService } from './addresses.service';
import { Address } from './entities/address.entity';

describe('AddressesService', () => {
  let service: AddressesService;
  let repo: { insert: jest.Mock };

  beforeEach(async () => {
    repo = { insert: jest.fn().mockResolvedValue({ identifiers: [{ id: 1 }] }) };
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        AddressesService,
        { provide: getRepositoryToken(Address), useValue: repo },
      ],
    }).compile();

    service = module.get<AddressesService>(AddressesService);
  });

  it('inserts a new address', async () => {
    const dto = { street: 'Main 1', city: 'Haifa', zipCode: 31000, country: 'Israel' };
    await service.create(dto as any);
    expect(repo.insert).toHaveBeenCalledWith(dto);
  });
});
