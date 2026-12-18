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

  @Type(() => Number)
  @IsNumber()
  @IsPositive()
  price: number;

  @IsOptional()
  @IsString()
  imageUrl?: string;

  @IsOptional()
  @Type(() => Number)
  @IsPositive()
  categoryId?: number;

  @IsOptional()
  @IsPositive()
  ageCategoryId?: number;

  @IsOptional()
  category?: { id?: number };

  @IsOptional()
  genres?: Pick<Genre, 'id'>[];
}
