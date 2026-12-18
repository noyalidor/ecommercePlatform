import { Type } from 'class-transformer';
import { IsInt, IsNumber } from 'class-validator';

export class CreateOrderItemDto {
  @IsInt()
  bookId: number;

  @IsInt()
  quantity: number;

  @Type(() => Number)
  @IsNumber()
  price: number;
}
