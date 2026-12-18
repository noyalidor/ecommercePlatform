import { Exclude } from "class-transformer";
import { Book } from "src/books/entities/book.entity";
import { User } from "src/users/entities/user.entity";
import { Entity, PrimaryColumn, Column, ManyToOne, JoinColumn } from "typeorm";

@Entity({ name: 'cart_items' })
export class CartItem {
  @Exclude()
  @PrimaryColumn({ name: 'user_id' })
  userId: number;

  @PrimaryColumn({ name: 'book_id' })
  bookId: number;

  @Column()
  quantity: number;

  @ManyToOne(() => User, (user) => user.cartItems)
  @JoinColumn({ name: 'user_id' })
  user: User;

  @ManyToOne(() => Book, (book) => book.cartItems,{eager:true})
  @JoinColumn({ name: 'book_id' })
  book: Book;
}
