import { Injectable } from '@nestjs/common';
import { CreateGenreDto } from './dto/create-genre.dto';
import { UpdateGenreDto } from './dto/update-genre.dto';
import { Genre } from './entities/genre.entity';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

@Injectable()
export class GenresService {
  constructor(
      @InjectRepository(Genre)
      private readonly genreRepository: Repository<Genre>,
    ) {}
  // create(createGenreDto: CreateGenreDto) {
  //   return 'This action adds a new genre';
  // }

  async getAllGenres() {
    return await this.genreRepository.find();
  }

  // findOne(id: number) {
  //   return `This action returns a #${id} genre`;
  // }

  // update(id: number, updateGenreDto: UpdateGenreDto) {
  //   return `This action updates a #${id} genre`;
  // }

  // remove(id: number) {
  //   return `This action removes a #${id} genre`;
  // }
}
