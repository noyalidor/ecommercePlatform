import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateOrderDto } from './dto/create-order.dto';
import { UpdateOrderDto } from './dto/update-order.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Order } from './entities/order.entity';
import { Repository } from 'typeorm';
import { User } from 'src/users/entities/user.entity';
import { OrderItemsService } from 'src/order-items/order-items.service';

@Injectable()
export class OrdersService {
  constructor(
    @InjectRepository(Order)
    private readonly orderRepository: Repository<Order>,
    private orderItemsService: OrderItemsService,
  ) {}

  async addNewOrder(createOrderDto: CreateOrderDto): Promise<Order> {
    const order = await this.orderRepository.create(createOrderDto);

    return await this.orderRepository.save(order);
  }

  async getAllOrders() {
    return await this.orderRepository.find({ relations: { costumer: true , address:true} });
  }

  async getOrderById(id: number) {
    return this.orderRepository.findOne({ where: { id } ,relations:{ address:true}});
  }

  async getUserOrders (costumerId:number){
    return await this.orderRepository.find({where:{costumerId},relations:{address:true, costumer:true}})
  }

  async findAllItemsOfSpecificOrder(id: number) {
    return await this.orderItemsService.findAllItemsOfSpecificOrder(id);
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
