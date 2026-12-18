import { Order } from 'src/orders/entities/order.entity';
import { Entity, PrimaryGeneratedColumn, Column, OneToMany } from 'typeorm';

@Entity({ name: 'addresses' })
export class Address {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  street: string;

  @Column()
  city: string;

  @Column({ name: 'zip_code' })
  zipCode: number;
  @Column()
  country: string;

  @Column({ name: 'user_id', type: 'integer', nullable: true })
  userId: number | null;

  @OneToMany(() => Order, (order) => order.address)
  orders: Order[];
}
