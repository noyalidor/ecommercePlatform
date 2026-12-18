import { Test, TestingModule } from '@nestjs/testing';
import { getRepositoryToken } from '@nestjs/typeorm';
import { BadRequestException, NotFoundException } from '@nestjs/common';
import { OrdersService } from './orders.service';
import { Order } from './entities/order.entity';
import { OrderItem } from 'src/order-items/entities/order-item.entity';
import { Address } from 'src/addresses/entities/address.entity';
import { Book } from 'src/books/entities/book.entity';
import { OrderStatus } from 'src/order-status';

describe('OrdersService', () => {
  let service: OrdersService;
  let orderRepo: { create: jest.Mock; save: jest.Mock; find: jest.Mock; findOne: jest.Mock; remove: jest.Mock };
  let orderItemRepo: { create: jest.Mock; save: jest.Mock; find: jest.Mock };
  let addressRepo: { save: jest.Mock; findOne: jest.Mock };
  let bookRepo: { findOne: jest.Mock };

  beforeEach(async () => {
    orderRepo = {
      create: jest.fn((d) => d),
      save: jest.fn((d) => Promise.resolve({ id: 100, ...d })),
      find: jest.fn(),
      findOne: jest.fn(),
      remove: jest.fn(),
    };
    orderItemRepo = {
      create: jest.fn((d) => d),
      save: jest.fn((d) => Promise.resolve(d)),
      find: jest.fn(),
    };
    addressRepo = {
      save: jest.fn((d) => Promise.resolve({ id: 50, ...d })),
      findOne: jest.fn(),
    };
    bookRepo = { findOne: jest.fn() };

    const module: TestingModule = await Test.createTestingModule({
      providers: [
        OrdersService,
        { provide: getRepositoryToken(Order), useValue: orderRepo },
        { provide: getRepositoryToken(OrderItem), useValue: orderItemRepo },
        { provide: getRepositoryToken(Address), useValue: addressRepo },
        { provide: getRepositoryToken(Book), useValue: bookRepo },
      ],
    }).compile();

    service = module.get<OrdersService>(OrdersService);
  });

  it('rejects an order with no items', async () => {
    await expect(
      service.addNewOrder({ costumerId: 1, orderItems: [] } as any),
    ).rejects.toThrow(BadRequestException);
  });

  it('throws NotFoundException when a referenced book does not exist', async () => {
    bookRepo.findOne.mockResolvedValue(null);
    await expect(
      service.addNewOrder({
        costumerId: 1,
        orderItems: [{ bookId: 999, quantity: 1 }],
        phoneNumber: '0501234567',
        deliveryMethod: 'shipping',
        paymentMethod: 'card',
      } as any),
    ).rejects.toThrow(NotFoundException);
  });

  it('creates an order with inline address, calculates total, and strips customer password', async () => {
    bookRepo.findOne
      .mockResolvedValueOnce({ id: 1, price: 20 })
      .mockResolvedValueOnce({ id: 2, price: 15.5 });
    orderRepo.findOne.mockResolvedValue({
      id: 100,
      total: 55.5,
      status: OrderStatus.Pending,
      costumer: { id: 1, email: 'u@example.com', password: 'secret' },
    });

    const result = await service.addNewOrder({
      costumerId: 1,
      address: { street: 'Herzl 1', city: 'Tel Aviv', zipCode: 12345, country: 'Israel' },
      phoneNumber: '0501234567',
      deliveryMethod: 'shipping',
      paymentMethod: 'card',
      orderItems: [
        { bookId: 1, quantity: 2 },
        { bookId: 2, quantity: 1 },
      ],
    } as any);

    expect(addressRepo.save).toHaveBeenCalledWith(
      expect.objectContaining({ street: 'Herzl 1', userId: 1 }),
    );
    expect(orderRepo.create).toHaveBeenCalledWith(
      expect.objectContaining({ total: 55.5, addressId: 50, status: OrderStatus.Pending }),
    );
    expect((result.costumer as any).password).toBeUndefined();
  });

  it('updates order status and rejects invalid statuses', async () => {
    orderRepo.findOne.mockResolvedValueOnce({ id: 100, status: OrderStatus.Pending });
    const updated = await service.updateOrder(100, { status: OrderStatus.Shipped });
    expect(updated.status).toBe(OrderStatus.Shipped);

    orderRepo.findOne.mockResolvedValueOnce({ id: 100, status: OrderStatus.Pending });
    await expect(
      service.updateOrder(100, { status: 'INVALID' as any }),
    ).rejects.toThrow(BadRequestException);
  });

  it('throws NotFoundException when deleting a non-existent order', async () => {
    orderRepo.findOne.mockResolvedValue(null);
    await expect(service.deleteOrder(999)).rejects.toThrow(NotFoundException);
  });
});
