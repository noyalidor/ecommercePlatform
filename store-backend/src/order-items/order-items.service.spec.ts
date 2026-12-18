import { Test, TestingModule } from '@nestjs/testing';
import { getRepositoryToken } from '@nestjs/typeorm';
import { NotFoundException } from '@nestjs/common';
import { OrderItemsService } from './order-items.service';
import { OrderItem } from './entities/order-item.entity';

describe('OrderItemsService', () => {
  let service: OrderItemsService;
  let repo: { create: jest.Mock; save: jest.Mock; find: jest.Mock; findOne: jest.Mock; delete: jest.Mock };

  beforeEach(async () => {
    repo = {
      create: jest.fn((d) => d),
      save: jest.fn((d) => Promise.resolve(d)),
      find: jest.fn(),
      findOne: jest.fn(),
      delete: jest.fn(),
    };

    const module: TestingModule = await Test.createTestingModule({
      providers: [
        OrderItemsService,
        { provide: getRepositoryToken(OrderItem), useValue: repo },
      ],
    }).compile();

    service = module.get<OrderItemsService>(OrderItemsService);
  });

  it('creates an order item', async () => {
    const item = await service.createOrderItem({ orderId: 1, bookId: 2, quantity: 3, price: 10 } as any);
    expect(item).toEqual({ orderId: 1, bookId: 2, quantity: 3, price: 10 });
  });

  it('updates an existing order item and throws NotFoundException when missing', async () => {
    repo.findOne.mockResolvedValueOnce({ orderId: 1, bookId: 2, quantity: 1, price: 10 });
    const updated = await service.updateOrderItem(1, 2, { quantity: 5, price: 12 });
    expect(updated.quantity).toBe(5);
    expect(updated.price).toBe(12);

    repo.findOne.mockResolvedValueOnce(null);
    await expect(service.updateOrderItem(1, 99, { quantity: 2 })).rejects.toThrow(NotFoundException);
  });

  it('removes an item from an order', async () => {
    repo.delete.mockResolvedValue({ affected: 1 });
    await service.removeFromOrder(1, 2);
    expect(repo.delete).toHaveBeenCalledWith({ orderId: 1, bookId: 2 });
  });
});
