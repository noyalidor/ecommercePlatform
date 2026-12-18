import { Module } from '@nestjs/common';
import { BooksService } from './books.service';
import { BooksController } from './books.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Book } from './entities/book.entity';
import { Category } from 'src/categories/entities/category.entity';
import { Genre } from 'src/genres/entities/genre.entity';
import { OrderItem } from 'src/order-items/entities/order-item.entity';
import { CartItem } from 'src/cart_items/entities/cart_item.entity';
import { AuthModule } from 'src/auth/auth.module';

@Module({
  imports: [
    TypeOrmModule.forFeature([Book, Genre, Category, OrderItem, CartItem]),AuthModule
  ],
  controllers: [BooksController],
  providers: [BooksService],
})
export class BooksModule {}
