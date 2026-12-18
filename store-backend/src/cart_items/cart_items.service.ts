import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateCartItemDto } from './dto/create-cart_item.dto';
import { UpdateCartItemDto } from './dto/update-cart_item.dto';
import { CartItem } from './entities/cart_item.entity';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

@Injectable()
export class CartItemsService {
  constructor(
    @InjectRepository(CartItem)
    private readonly cartItemRepository: Repository<CartItem>,
  ) {}

  async addItemToCart(createCartItemDto: CreateCartItemDto,userId:number) {
    const {  bookId, quantity } = createCartItemDto;
    const existingItem = await this.findCartItem(userId, bookId);

    if (existingItem) {
      return await this.cartItemRepository.update(
        { userId, bookId },
        { quantity: existingItem.quantity + quantity },
      );
    }

    return this.cartItemRepository.insert({
      bookId,
      quantity,
      userId,
    });
  }

  findAll() {
    return this.cartItemRepository.find();
  }

  getCartByUserId(userId: number) {
    return this.cartItemRepository.find({ where: { userId } });
  }

  findCartItem(userId: number, bookId: number) {
    return this.cartItemRepository.findOne({ where: { userId, bookId } });
  }

  async updateCartItem(
    userId: number,
    bookId: number,
    updateCartItemDto: UpdateCartItemDto,
  ) {
    const cartItem = await this.findCartItem(userId, bookId);

    if (!cartItem) {
      return null;
    }

    cartItem.quantity = updateCartItemDto.quantity;
    return await this.cartItemRepository.save(cartItem);
  }

  async clearCart(userId: number) {
    return await this.cartItemRepository.delete({ userId });
  }

  async removeFromCart(userId: number, bookId: number){
    return await this.cartItemRepository.delete({ userId, bookId });
  }
}
