import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  NotFoundException,
} from '@nestjs/common';
import { CategoriesService } from './categories.service';
import { CreateCategoryDto } from './dto/create-category.dto';
import { UpdateCategoryDto } from './dto/update-category.dto';

@Controller('categories')
export class CategoriesController {
  constructor(private readonly categoriesService: CategoriesService) {}

  // @Post()
  // create(@Body() createAgeCategoryDto: CreateAgeCategoryDto) {
  //   return this.ageCategoriesService.create(createAgeCategoryDto);
  // }

  @Get()
  async getAllCategories() {
    const categories = await this.categoriesService.getAllCategories();

    if (!categories) {
      throw new NotFoundException();
    }

    return categories;
  }

  @Get(':id/books')
  async getCategoryBooks(@Param('id') id: string) {
    const data = await this.categoriesService.getCategoryBooks(+id);

    if (!data?.books) {
      throw new NotFoundException();
    }

    return data.books;
  }

  // @Get(':id')
  // findOne(@Param('id') id: string) {
  //   return this.ageCategoriesService.findOne(+id);
  // }

  // @Patch(':id')
  // update(@Param('id') id: string, @Body() updateAgeCategoryDto: UpdateAgeCategoryDto) {
  //   return this.ageCategoriesService.update(+id, updateAgeCategoryDto);
  // }

  // @Delete(':id')
  // remove(@Param('id') id: string) {
  //   return this.ageCategoriesService.remove(+id);
  // }
}
