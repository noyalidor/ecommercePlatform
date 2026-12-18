import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { CreateOrderDto } from './dto/create-order.dto';
import { UpdateOrderDto } from './dto/update-order.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Order } from './entities/order.entity';
import { Repository } from 'typeorm';
import { OrderItem } from 'src/order-items/entities/order-item.entity';
import { Address } from 'src/addresses/entities/address.entity';
import { Book } from 'src/books/entities/book.entity';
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
    @InjectRepository(Book)
    private readonly bookRepository: Repository<Book>,
  ) {}

  async addNewOrder(createOrderDto: CreateOrderDto): Promise<Order> {
    if (!createOrderDto.orderItems?.length) {
      throw new BadRequestException('Order must include at least one book');
    }

    const costumerId = createOrderDto.costumerId;
    let addressId: number | undefined;
    if (createOrderDto.address) {
      const address = await this.addressRepository.save({
        street: createOrderDto.address.street,
        city: createOrderDto.address.city,
        zipCode: createOrderDto.address.zipCode,
        country: createOrderDto.address.country,
        userId: costumerId,
      });
      addressId = address.id;
    } else if (createOrderDto.addressId) {
      const address = await this.addressRepository.findOne({
        where: { id: createOrderDto.addressId, userId: costumerId },
      });
      if (!address) {
        throw new NotFoundException('Address not found');
      }
      addressId = address.id;
    }

    const pricedItems: { bookId: number; quantity: number; price: number }[] = [];
    let total = 0;
    for (const item of createOrderDto.orderItems) {
      const book = await this.bookRepository.findOne({ where: { id: item.bookId } });
      if (!book) {
        throw new NotFoundException('Book not found');
      }
      const price = Number(book.price);
      total += price * item.quantity;
      pricedItems.push({
        bookId: book.id,
        quantity: item.quantity,
        price,
      });
    }

    const order = await this.orderRepository.save(
      this.orderRepository.create({
        costumerId,
        addressId,
        phoneNumber: createOrderDto.phoneNumber,
        total,
        deliveryMethod: createOrderDto.deliveryMethod,
        paymentMethod: createOrderDto.paymentMethod,
        status: OrderStatus.Pending,
      }),
    );

    await this.orderItemRepository.save(
      pricedItems.map((item) =>
        this.orderItemRepository.create({
          orderId: order.id,
          bookId: item.bookId,
          quantity: item.quantity,
          price: item.price,
        }),
      ),
    );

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

    if (updateOrderDto.status) {
      if (!Object.values(OrderStatus).includes(updateOrderDto.status)) {
        throw new BadRequestException('Invalid order status');
      }
      order.status = updateOrderDto.status;
    }
    return this.withoutPassword(await this.orderRepository.save(order));
  }

  async deleteOrder(id: number) {
    const order = await this.getOrderById(id);
    if (!order) {
      throw new NotFoundException();
    }

    return await this.orderRepository.remove(order);
  }
}
