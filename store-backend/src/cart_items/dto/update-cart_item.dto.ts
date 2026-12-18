import { PartialType } from '@nestjs/swagger';
import { CreateCartItemDto } from './create-cart_item.dto';
import { IsInt, Min } from 'class-validator';

export class UpdateCartItemDto{
      @IsInt()
      @Min(1)
      quantity: number;
}
