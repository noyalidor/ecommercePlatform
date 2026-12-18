import { Book } from "src/books/entities/book.entity";
import { Column, Entity, ManyToMany, PrimaryGeneratedColumn } from "typeorm";

@Entity({ name: 'genres' })
export class Genre {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  name: string;

  @ManyToMany(() => Book, (book) => book.genres, {
    onDelete: 'NO ACTION',
    onUpdate: 'NO ACTION',
  })
  books?: Book[];
}
