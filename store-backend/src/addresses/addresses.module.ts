import { Module } from '@nestjs/common';
import { AddressesService } from './addresses.service';
import { AddressesController } from './addresses.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Order } from 'src/orders/entities/order.entity';
import { Address } from './entities/address.entity';

@Module({
  imports:[TypeOrmModule.forFeature([Address,Order])],
  controllers: [AddressesController],
  providers: [AddressesService],
})
export class AddressesModule {}
