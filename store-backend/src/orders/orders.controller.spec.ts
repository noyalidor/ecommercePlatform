import { Test, TestingModule } from '@nestjs/testing';
import { JwtService } from '@nestjs/jwt';
import { OrdersController } from './orders.controller';
import { OrdersService } from './orders.service';
import { AuthGuard } from 'src/auth/guards/auth.guards';
import { RolesGuard } from 'src/auth/guards/role.guards';

describe('OrdersController', () => {
  let controller: OrdersController;
  let service: { getAllOrders: jest.Mock; getUserOrders: jest.Mock };

  beforeEach(async () => {
    service = { getAllOrders: jest.fn(), getUserOrders: jest.fn() };
    const module: TestingModule = await Test.createTestingModule({
      controllers: [OrdersController],
      providers: [
        { provide: OrdersService, useValue: service },
        { provide: JwtService, useValue: { verifyAsync: jest.fn() } },
      ],
    })
      .overrideGuard(AuthGuard)
      .useValue({ canActivate: () => true })
      .overrideGuard(RolesGuard)
      .useValue({ canActivate: () => true })
      .compile();

    controller = module.get<OrdersController>(OrdersController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });

  it('returns orders for the authenticated user', async () => {
    service.getUserOrders.mockResolvedValue([{ id: 1, total: 25 }]);
    await expect(controller.getUserOrders({ user: { sub: 1 } })).resolves.toEqual([
      { id: 1, total: 25 },
    ]);
  });
});
