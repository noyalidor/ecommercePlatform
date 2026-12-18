import { Test, TestingModule } from '@nestjs/testing';
import { JwtService } from '@nestjs/jwt';
import { CartItemsController } from './cart_items.controller';
import { CartItemsService } from './cart_items.service';
import { AuthGuard } from 'src/auth/guards/auth.guards';

describe('CartItemsController', () => {
  let controller: CartItemsController;
  let service: { getCartByUserId: jest.Mock };

  beforeEach(async () => {
    service = { getCartByUserId: jest.fn() };
    const module: TestingModule = await Test.createTestingModule({
      controllers: [CartItemsController],
      providers: [
        { provide: CartItemsService, useValue: service },
        { provide: JwtService, useValue: { verifyAsync: jest.fn() } },
      ],
    })
      .overrideGuard(AuthGuard)
      .useValue({ canActivate: () => true })
      .compile();

    controller = module.get<CartItemsController>(CartItemsController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });

  it('returns cart items for the authenticated user', async () => {
    service.getCartByUserId.mockResolvedValue([{ bookId: 1, quantity: 2 }]);
    await expect(controller.getCartByUserId({ user: { sub: 1 } })).resolves.toEqual([
      { bookId: 1, quantity: 2 },
    ]);
  });
});
