import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { CreateBookDto } from './dto/create-book.dto';
import { UpdateBookDto } from './dto/update-book.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Book } from './entities/book.entity';
import { Repository } from 'typeorm';


@Injectable()
export class BooksService {
  constructor(

    @InjectRepository(Book)
    private readonly bookRepository: Repository<Book>,
  ) {}

  async addNewBook(createBookDto: CreateBookDto) {
    return await this.bookRepository.save(createBookDto);
  }

  async getAllBooks() {
    return await this.bookRepository.find({
      relations: [ 'category'],
    });
  }


  async getBookById(id: number) {
    return await this.bookRepository.findOne({
      where: { id },
      relations: [ 'category'],
    });
  }

  async updateBook(id: number, updateBookDto: UpdateBookDto) {
    const book = await this.getBookById(id);
    if (!book) {
      throw new NotFoundException();
    }

    Object.assign(book, updateBookDto);
    return await this.bookRepository.save(book);
  }

  async removeBook(id: number) {
    const book = await this.getBookById(id);
    if (!book) {
      throw new NotFoundException();
    }

    return await this.bookRepository.remove(book);
  }
}
