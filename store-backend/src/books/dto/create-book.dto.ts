import { Type } from "class-transformer";
import { IsNumber, IsOptional, IsPositive, IsString, ValidateNested } from "class-validator";
import { Genre } from "src/genres/entities/genre.entity";

export class CreateBookDto {
  @IsString()
  title: string;

  @IsString()
  author: string;

  @IsOptional()
  @IsString()
  description?: string;

  @IsNumber()
  @IsPositive()
  price: number;

  @IsOptional()
  imageUrl?: string;

  @IsOptional()
  @IsPositive()
  ageCategoryId?: number;

  @IsOptional()
  genres?: Pick<Genre, 'id'>[];
}
