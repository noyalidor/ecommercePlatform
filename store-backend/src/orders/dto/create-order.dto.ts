import { Type } from "class-transformer";
import { IsOptional, IsDate, IsString, IsNumber, IsPositive, IsArray, ValidateNested } from "class-validator";
import { CreateAddressDto } from "src/addresses/dto/create-address.dto";
import { CreateOrderItemDto } from "src/order-items/dto/create-order-item.dto";
import { OrderStatus } from "src/order-status";

export class CreateOrderDto {
  @IsOptional()
  @IsDate()
  created_at?: Date;

  @IsOptional()
  @IsString()
  status?: OrderStatus;

  @IsString()
  phoneNumber: string;

  @Type(() => Number)
  @IsNumber()
  @IsPositive()
  total: number;

  @IsOptional()
  @IsPositive()
  costumerId?: number;

  @IsOptional()
  @IsPositive()
  addressId?: number;

  @IsString()
  deliveryMethod: string;



  @IsString()
  paymentMethod: string;

  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => CreateOrderItemDto)
  orderItems: CreateOrderItemDto[];

  @Type(() => CreateAddressDto)
  @IsOptional()
  @ValidateNested()
  address?: CreateAddressDto;
}
