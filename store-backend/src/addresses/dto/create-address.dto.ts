import { IsInt, IsString } from "class-validator";

export class CreateAddressDto {
  @IsString()
  street: string;

  @IsString()
  city: string;

  @IsInt()
  zipCode: number;

  @IsString()
  country: string;
}
