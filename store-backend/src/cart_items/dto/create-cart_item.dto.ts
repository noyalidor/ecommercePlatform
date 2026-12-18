import { Type } from "class-transformer";
import { IsInt, Min } from "class-validator";

export class CreateCartItemDto {
  @Type(() => Number)
  @IsInt()
  bookId: number;

  @Type(() => Number)
  @IsInt()
  @Min(1)
  quantity: number;
}
