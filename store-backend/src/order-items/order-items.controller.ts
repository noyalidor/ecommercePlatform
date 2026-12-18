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
} from '@nestjs/common';
import { OrderItemsService } from './order-items.service';
import { CreateOrderItemDto } from './dto/create-order-item.dto';
import { UpdateOrderItemDto } from './dto/update-order-item.dto';
import { AuthGuard } from 'src/auth/guards/auth.guards';
import { RolesGuard } from 'src/auth/guards/role.guards';
import { Roles } from 'src/auth/decorators/role.decorator';
import { Role } from 'src/users/role.enum';

@UseGuards(AuthGuard, RolesGuard)
@Roles(Role.Admin)
@Controller('order-items')
export class OrderItemsController {
  constructor(private readonly orderItemsService: OrderItemsService) {}

  @Post()
  @UsePipes(new ValidationPipe())
  createOrderItem(@Body() createOrderItemDto: CreateOrderItemDto) {
    return this.orderItemsService.createOrderItem(createOrderItemDto);
  }

  @Get(':productId')
  async findAllOrderedItemsOfSpecificItem(@Param('productId') id: string) {
    const items =
      await this.orderItemsService.findAllOrderedItemsOfSpecificItem(+id);

    if (!items || items.length === 0) {
      throw new NotFoundException('No Ordered items of this product');
    }

    return items;
  }

  @UsePipes(new ValidationPipe())
  @Patch(':orderId/book/:bookId')
  updateCartItem(
    @Param('orderId') orderId: string,
    @Param('bookId') bookId: string,
    @Body() updateOrderDto: UpdateOrderItemDto,
  ) {
    return this.orderItemsService.updateOrderItem(
      +orderId,
      +bookId,
      updateOrderDto,
    );
  }

  @Delete(':orderId/book/:bookId')
  async removeFromOrder(
    @Param('orderId') orderId: string,
    @Param('bookId') bookId: string,
  ) {
    const result = await this.orderItemsService.removeFromOrder(
      +orderId,
      +bookId,
    );

    if (result.affected === 0) {
      throw new NotFoundException('Order Item not found');
    }

    return result;
  }
}
