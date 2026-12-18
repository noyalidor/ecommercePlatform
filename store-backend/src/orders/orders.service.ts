import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateOrderDto } from './dto/create-order.dto';
import { UpdateOrderDto } from './dto/update-order.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Order } from './entities/order.entity';
import { Repository } from 'typeorm';
import { OrderItem } from 'src/order-items/entities/order-item.entity';
import { Address } from 'src/addresses/entities/address.entity';
import { OrderStatus } from 'src/order-status';

@Injectable()
export class OrdersService {
  constructor(
    @InjectRepository(Order)
    private readonly orderRepository: Repository<Order>,
    @InjectRepository(OrderItem)
    private readonly orderItemRepository: Repository<OrderItem>,
    @InjectRepository(Address)
    private readonly addressRepository: Repository<Address>,
  ) {}

  async addNewOrder(createOrderDto: CreateOrderDto): Promise<Order> {
    let addressId = createOrderDto.addressId;
    if (createOrderDto.address) {
      const address = await this.addressRepository.save(createOrderDto.address);
      addressId = address.id;
    }

    const order = await this.orderRepository.save(
      this.orderRepository.create({
        costumerId: createOrderDto.costumerId,
        addressId,
        phoneNumber: createOrderDto.phoneNumber,
        total: createOrderDto.total,
        deliveryMethod: createOrderDto.deliveryMethod,
        paymentMethod: createOrderDto.paymentMethod,
        status: createOrderDto.status ?? OrderStatus.Pending,
      }),
    );

    if (createOrderDto.orderItems?.length) {
      await this.orderItemRepository.save(
        createOrderDto.orderItems.map((item) =>
          this.orderItemRepository.create({
            orderId: order.id,
            bookId: item.bookId,
            quantity: item.quantity,
            price: item.price,
          }),
        ),
      );
    }

    return this.withoutPassword((await this.getOrderById(order.id)) ?? order);
  }

  async getAllOrders() {
    const orders = await this.orderRepository.find({ relations: { costumer: true, address: true } });
    return orders.map((order) => this.withoutPassword(order));
  }

  async getOrderById(id: number) {
    const order = await this.orderRepository.findOne({ where: { id }, relations: { address: true, costumer: true } });
    return order ? this.withoutPassword(order) : order;
  }

  async getUserOrders(costumerId: number) {
    const orders = await this.orderRepository.find({
      where: { costumerId },
      relations: { address: true, costumer: true },
    });
    return orders.map((order) => this.withoutPassword(order));
  }

  private withoutPassword(order: Order): Order {
    if (order.costumer) {
      delete (order.costumer as { password?: string }).password;
    }
    return order;
  }

  async findAllItemsOfSpecificOrder(id: number) {
    return await this.orderItemRepository.find({ where: { orderId: id } });
  }

  async updateOrder(id: number, updateOrderDto: UpdateOrderDto) {
    const order = await this.getOrderById(id);

    if (!order) {
      throw new NotFoundException();
    }

    Object.assign(order, updateOrderDto);
    return await this.orderRepository.save(order);
  }

  async deleteOrder(id: number) {
    const order = await this.getOrderById(id);
    if (!order) {
      throw new NotFoundException();
    }

    return await this.orderRepository.remove(order);
  }
}
