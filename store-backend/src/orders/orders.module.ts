import { Module } from '@nestjs/common';
import { OrdersService } from './orders.service';
import { OrdersController } from './orders.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Order } from './entities/order.entity';
import { OrderItem } from 'src/order-items/entities/order-item.entity';
import { User } from 'src/users/entities/user.entity';
import { OrderItemsModule } from 'src/order-items/order-items.module';
import { Address } from 'src/addresses/entities/address.entity';
import { AuthModule } from 'src/auth/auth.module';
import { Book } from 'src/books/entities/book.entity';

@Module({
  imports: [OrderItemsModule, TypeOrmModule.forFeature([Order, OrderItem, User, Address, Book]), AuthModule],
  controllers: [OrdersController],
  providers: [OrdersService],
})
export class OrdersModule {}
