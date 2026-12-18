import { MiddlewareConsumer, Module, NestModule } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { TypeOrmModule, TypeOrmModuleOptions } from '@nestjs/typeorm';
import { UsersModule } from './users/users.module';
import { User } from './users/entities/user.entity';
import { GenresModule } from './genres/genres.module';
import { Genre } from './genres/entities/genre.entity';
import { CategoriesModule } from './categories/categories.module';
import { Category } from './categories/entities/category.entity';
import { BooksModule } from './books/books.module';
import { Book } from './books/entities/book.entity';
import { OrdersModule } from './orders/orders.module';
import { OrderItemsModule } from './order-items/order-items.module';
import { OrderItem } from './order-items/entities/order-item.entity';
import { Order } from './orders/entities/order.entity';
import { AuthModule } from './auth/auth.module';
import { CartItemsModule } from './cart_items/cart_items.module';
import { CartItem } from './cart_items/entities/cart_item.entity';
import { LoggerMiddleware } from './middlewares/logger.middleware';
import { AddressesModule } from './addresses/addresses.module';
import { Address } from './addresses/entities/address.entity';

@Module({
  imports: [
    ConfigModule.forRoot(),
    TypeOrmModule.forRootAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (configService: ConfigService): TypeOrmModuleOptions => {
        const databaseUrl = configService.get<string>('DATABASE_URL')?.trim();
        const entities = [User, Genre, Category, Book, OrderItem, Order, CartItem, Address];
        if (databaseUrl) {
          return {
            type: 'postgres' as const,
            url: databaseUrl,
            entities,
            synchronize: false,
          };
        }
        return {
          type: 'postgres' as const,
          host: configService.get('DB_HOST'),
          port: Number(configService.get('DB_PORT') ?? 5432),
          username: configService.get('DB_USERNAME'),
          password: configService.get('DB_PASSWORD'),
          database: configService.get<string>('DB_NAME'),
          schema: configService.get<string>('SCHEMA')?.trim() || 'public',
          entities,
          synchronize: false,
        };
      },
    }),
    UsersModule,
    GenresModule,
    CategoriesModule,
    BooksModule,
    OrdersModule,
    OrderItemsModule,
    AuthModule,
    CartItemsModule,
    AddressesModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule implements NestModule{
  configure(consumer: MiddlewareConsumer) {
    consumer.apply(LoggerMiddleware).forRoutes('*');
  }
}
