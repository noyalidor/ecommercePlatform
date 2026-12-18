import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateOrderItemDto } from './dto/create-order-item.dto';
import { UpdateOrderItemDto } from './dto/update-order-item.dto';
import { OrderItem } from './entities/order-item.entity';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

@Injectable()
export class OrderItemsService {
  constructor(
    @InjectRepository(OrderItem)
    private readonly orderItemRepository: Repository<OrderItem>,
  ) {}
  async createOrderItem(createOrderItemDto: CreateOrderItemDto) {
    const orderItem = await this.orderItemRepository.create(createOrderItemDto);

    return await this.orderItemRepository.save(orderItem);
  }

  async findAllItemsOfSpecificOrder(orderId: number) {
    return await this.orderItemRepository.find({
      where: { order: { id: orderId } },
      relations: ['book'],
    });
  }

  async findAllOrderedItemsOfSpecificItem(itemId: number) {
    return await this.orderItemRepository.find({
      where: { book: { id: itemId } }
    });
  }

  findOrderItem(orderId: number, bookId: number) {
    return this.orderItemRepository.findOne({ where: { orderId, bookId } });
  }


  async updateOrderItem(
    orderId: number,
    bookId: number,
    updateOrderItemDto: UpdateOrderItemDto,
  ) {
    const orderItem = await this.findOrderItem(orderId, bookId);

    if (!orderItem) {
      throw new NotFoundException("Order item not found");
    }

    if (updateOrderItemDto.quantity !== undefined) {
      orderItem.quantity = updateOrderItemDto.quantity;
    }
    if (updateOrderItemDto.price !== undefined) {
      orderItem.price = updateOrderItemDto.price;
    }
    return await this.orderItemRepository.save(orderItem);
  }


  async removeFromOrder(orderId: number, bookId: number) {
    return await this.orderItemRepository.delete({ orderId, bookId });
  }
}
