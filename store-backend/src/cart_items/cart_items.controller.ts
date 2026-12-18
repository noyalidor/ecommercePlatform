import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  UsePipes,
  ValidationPipe,
  NotFoundException,
  UseGuards,
  Request,
  ClassSerializerInterceptor,
  UseInterceptors,
} from '@nestjs/common';
import { CartItemsService } from './cart_items.service';
import { CreateCartItemDto } from './dto/create-cart_item.dto';
import { UpdateCartItemDto } from './dto/update-cart_item.dto';
import { instanceToPlain } from 'class-transformer';
import { AuthGuard } from 'src/auth/guards/auth.guards';

@UseInterceptors(ClassSerializerInterceptor)
@UseGuards(AuthGuard)
@Controller('cart')
export class CartItemsController {
  constructor(private readonly cartItemsService: CartItemsService) {}

  @UsePipes(new ValidationPipe())
  @Post()
  addItemToCart(@Request() req, @Body() createCartItemDto: CreateCartItemDto) {
    return this.cartItemsService.addItemToCart(
      createCartItemDto,
      +req.user.sub,
    );
  }

  @Get()
  async getCartByUserId(@Request() req) {
    const cartItems = await this.cartItemsService.getCartByUserId(
      +req.user.sub,
    );

    return cartItems.map((cartItems) => instanceToPlain(cartItems));
  }

  @Get('book/:bookId')
  async findCartItem(@Request() req, @Param('bookId') bookId: string) {
    const item = await this.cartItemsService.findCartItem(
      +req.user.sub,
      +bookId,
    );

    if (!item) {
      throw new NotFoundException('Cart item not found');
    }

    return item;
  }

  @UsePipes(new ValidationPipe())
  @Patch('book/:bookId')
  async updateCartItem(
    @Request() req,
    @Param('bookId') bookId: string,
    @Body() updateCartItemDto: UpdateCartItemDto,
  ) {
    const result = await this.cartItemsService.updateCartItem(
      +req.user.sub,
      +bookId,
      updateCartItemDto,
    );

    if (!result) {
      throw new NotFoundException('cart item not found');
    }

    return result;
  }

  @Delete()
  async clearCart(@Request() req) {
    const result = await this.cartItemsService.clearCart(+req.user.sub);

    if (result.affected === 0) {
      throw new NotFoundException('The cart was already empty');
    }

    return result;
  }

  @Delete('book/:bookId')
  async removeFromCart(@Request() req, @Param('bookId') bookId: string) {
    const result = await this.cartItemsService.removeFromCart(
      +req.user.sub,
      +bookId,
    );

    if (result.affected === 0) {
      throw new NotFoundException('Item not found');
    }

    return result;
  }
}
