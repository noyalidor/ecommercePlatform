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
import { OrdersService } from './orders.service';
import { CreateOrderDto } from './dto/create-order.dto';
import { UpdateOrderDto } from './dto/update-order.dto';
import { AuthGuard } from 'src/auth/guards/auth.guards';
import { RolesGuard } from 'src/auth/guards/role.guards';
import { Roles } from 'src/auth/decorators/role.decorator';
import { Role } from 'src/users/role.enum';

@UseInterceptors(ClassSerializerInterceptor)
@Controller('orders')
export class OrdersController {
  constructor(private readonly ordersService: OrdersService) {}

  @UseGuards(AuthGuard)
  @UsePipes(new ValidationPipe())
  @Post()
  addNewOrder(@Request() req, @Body() createOrderDto: CreateOrderDto) {
    return this.ordersService.addNewOrder({
      ...createOrderDto,
      costumerId: req.user.sub,
    });
  }

  @UseGuards(AuthGuard,RolesGuard)
  @Roles(Role.Admin)
  @Get('/admin')
  getAllOrders() {
    return this.ordersService.getAllOrders();
  }

  @UseGuards(AuthGuard)
  @Get()
  getUserOrders(@Request() req) {
    return this.ordersService.getUserOrders(req.user.sub);
  }

  @UseGuards(AuthGuard)
  @Get(':id')
  async getOrderById(@Request() req, @Param('id') id: string) {
    const order = await this.ordersService.getOrderById(+id);

    if (!order) {
      throw new NotFoundException('Order not found');
    }
    if (req.user.role !== Role.Admin && order.costumerId !== req.user.sub) {
      throw new NotFoundException('Order not found');
    }

    return order;
  }

  @UseGuards(AuthGuard)
  @Get(':id/items')
  async findAllItemsOfSpecificOrder(@Request() req, @Param('id') id: string) {
    const order = await this.ordersService.getOrderById(+id);
    if (!order || (req.user.role !== Role.Admin && order.costumerId !== req.user.sub)) {
      throw new NotFoundException('Order or Items Not Found');
    }

    const items = await this.ordersService.findAllItemsOfSpecificOrder(+id);

    if (!items || items.length === 0) {
      throw new NotFoundException('Order or Items Not Found');
    }

    return items;
  }

  @UseGuards(AuthGuard, RolesGuard)
  @Roles(Role.Admin)
  @Patch(':id')
  updateOrder(@Param('id') id: string, @Body() updateOrderDto: UpdateOrderDto) {
    return this.ordersService.updateOrder(+id, updateOrderDto);
  }

  @UseGuards(AuthGuard, RolesGuard)
  @Roles(Role.Admin)
  @Delete(':id')
  deleteOrder(@Param('id') id: string) {
    return this.ordersService.deleteOrder(+id);
  }
}
