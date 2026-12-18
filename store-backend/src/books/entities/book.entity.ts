import { Category } from 'src/categories/entities/category.entity';
import { CartItem } from 'src/cart_items/entities/cart_item.entity';
import { Genre } from 'src/genres/entities/genre.entity';
import { OrderItem } from 'src/order-items/entities/order-item.entity';
import {
  Column,
  Entity,
  JoinColumn,
  JoinTable,
  ManyToMany,
  ManyToOne,
  PrimaryGeneratedColumn,
  OneToMany,
} from 'typeorm';

@Entity({ name: 'books' })
export class Book {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  title: string;

  @Column()
  author: string;

  @Column()
  description: string;

  @Column({ type: 'numeric' })
  price: number;

  @Column({ name: 'image_url' })
  imageUrl: string;

  @Column({ name: 'category_id' })
  categoryId: number;

  @ManyToMany(
    () => Genre,
    (genre) => genre.books, //optional
    { onDelete: 'NO ACTION', onUpdate: 'NO ACTION' ,eager:true, cascade:true},
  )
  @JoinTable({
    name: 'book_genres',
    joinColumn: {
      name: 'book_id',
      referencedColumnName: 'id',
    },
    inverseJoinColumn: {
      name: 'genre_id',
      referencedColumnName: 'id',
    },
  })
  genres?: Genre[];

  @ManyToOne(() => Category, (category) => category.books)
  @JoinColumn({ name: 'category_id' })
  category: Category;

  @OneToMany(() => OrderItem, (orderItem) => orderItem.book)
  orderItems: OrderItem[];

  @OneToMany(() => CartItem, (cartItem) => cartItem.book)
  cartItems: CartItem[];
}
