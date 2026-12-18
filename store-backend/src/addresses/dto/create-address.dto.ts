import { Type } from "class-transformer";
import { IsInt, IsString } from "class-validator";

export class CreateAddressDto {
  @IsString()
  street: string;

  @IsString()
  city: string;

  @Type(() => Number)
  @IsInt()
  zipCode: number;

  @IsString()
  country: string;
}
