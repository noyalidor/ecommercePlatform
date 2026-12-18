import { Test, TestingModule } from '@nestjs/testing';
import { getRepositoryToken } from '@nestjs/typeorm';
import { CartItemsService } from './cart_items.service';
import { CartItem } from './entities/cart_item.entity';

describe('CartItemsService', () => {
  let service: CartItemsService;
  let repo: {
    find: jest.Mock;
    findOne: jest.Mock;
    insert: jest.Mock;
    update: jest.Mock;
    save: jest.Mock;
    delete: jest.Mock;
  };

  beforeEach(async () => {
    repo = {
      find: jest.fn(),
      findOne: jest.fn(),
      insert: jest.fn(),
      update: jest.fn(),
      save: jest.fn((item) => Promise.resolve(item)),
      delete: jest.fn(),
    };

    const module: TestingModule = await Test.createTestingModule({
      providers: [
        CartItemsService,
        { provide: getRepositoryToken(CartItem), useValue: repo },
      ],
    }).compile();

    service = module.get<CartItemsService>(CartItemsService);
  });

  it('inserts a new cart item when it does not exist yet', async () => {
    repo.findOne.mockResolvedValue(null);
    repo.insert.mockResolvedValue({ identifiers: [{ userId: 1, bookId: 5 }] });

    await service.addItemToCart({ bookId: 5, quantity: 2 } as any, 1);

    expect(repo.insert).toHaveBeenCalledWith({
      userId: 1,
      bookId: 5,
      quantity: 2,
    });
  });

  it('increments quantity when item already exists in cart', async () => {
    repo.findOne.mockResolvedValue({ userId: 1, bookId: 5, quantity: 2 });
    repo.update.mockResolvedValue({ affected: 1 });

    await service.addItemToCart({ bookId: 5, quantity: 3 } as any, 1);

    expect(repo.update).toHaveBeenCalledWith(
      { userId: 1, bookId: 5 },
      { quantity: 5 },
    );
  });

  it('updates cart item quantity or returns null when missing', async () => {
    repo.findOne.mockResolvedValueOnce({ userId: 1, bookId: 5, quantity: 2 });
    const updated = await service.updateCartItem(1, 5, { quantity: 4 });
    expect(updated?.quantity).toBe(4);

    repo.findOne.mockResolvedValueOnce(null);
    await expect(service.updateCartItem(1, 99, { quantity: 1 })).resolves.toBeNull();
  });

  it('clears a user cart and removes a specific item', async () => {
    repo.delete.mockResolvedValue({ affected: 1 });
    await service.clearCart(1);
    expect(repo.delete).toHaveBeenCalledWith({ userId: 1 });

    await service.removeFromCart(1, 5);
    expect(repo.delete).toHaveBeenCalledWith({ userId: 1, bookId: 5 });
  });
});
