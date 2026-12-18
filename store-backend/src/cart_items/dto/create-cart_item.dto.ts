import { IsInt, Min } from "class-validator";

export class CreateCartItemDto {
  @IsInt()
  bookId: number;

  @IsInt()
  @Min(1)
  quantity: number;

}
