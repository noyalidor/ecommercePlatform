import { Address } from 'src/addresses/entities/address.entity';
import { OrderItem } from 'src/order-items/entities/order-item.entity';
import { OrderStatus } from 'src/order-status';
import { User } from 'src/users/entities/user.entity';
import {
  Entity,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
  OneToMany,
  Column,
} from 'typeorm';

@Entity({ name: 'orders' })
export class Order {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ name: 'costumer_id' })
  costumerId: number;

  @Column({ name: 'address_id' })
  addressId: number;

  @Column({ name: 'phone_number' })
  phoneNumber: string;

  @Column({ name: 'created_at', type: 'time without time zone' })
  createdAt: Date;

  @Column({ type: 'enum', enum: OrderStatus, default: OrderStatus.Pending })
  status: OrderStatus;

  @Column({ type: 'numeric' })
  total: number;

  @Column({ name: 'delivery_method' })
  deliveryMethod: string;

  @Column({ name: 'payment_method' })
  paymentMethod: string;

  @ManyToOne(() => User, (costumer) => costumer.orders)
  @JoinColumn({ name: 'costumer_id' })
  costumer: User;

  @ManyToOne(() => Address, (address) => address.orders, { cascade: true })
  @JoinColumn({ name: 'address_id' })
  address: Address;

  @OneToMany(() => OrderItem, (orderItem) => orderItem.order, {
    cascade: true,
    eager: true,
  })
  orderItems: OrderItem[];
}
