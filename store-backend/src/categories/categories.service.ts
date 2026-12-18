import { Injectable } from '@nestjs/common';
import { CreateCategoryDto } from './dto/create-category.dto';
import { UpdateCategoryDto } from './dto/update-category.dto';
import { Category } from './entities/category.entity';
import { Repository } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';

@Injectable()
export class CategoriesService {
  constructor(
    @InjectRepository(Category)
    private readonly categoryRepository: Repository<Category>,
  ) {}
  // create(createAgeCategoryDto: CreateAgeCategoryDto) {
  //   return 'This action adds a new ageCategory';
  // }

  async getAllCategories() {
    return await this.categoryRepository.find();
  }

  async getCategoryBooks(id: number) {
    return await this.categoryRepository.findOne({
      where: { id },
      relations: ['books'],
    });
  }

  // findOne(id: number) {
  //   return `This action returns a #${id} ageCategory`;
  // }

  // update(id: number, updateAgeCategoryDto: UpdateAgeCategoryDto) {
  //   return `This action updates a #${id} ageCategory`;
  // }

  // remove(id: number) {
  //   return `This action removes a #${id} ageCategory`;
  // }
}
