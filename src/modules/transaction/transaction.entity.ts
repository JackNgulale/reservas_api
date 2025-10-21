import { Entity, Column, PrimaryGeneratedColumn, ManyToOne, CreateDateColumn } from "typeorm";
import { User } from "../users/user.entity";

@Entity()
export class Transaction {
  @PrimaryGeneratedColumn()
  id: number;

  @ManyToOne(() => User, user => user.transactions)
  user: User;

  @Column({ type: 'decimal', precision: 10, scale: 2 })
  amount: number; // valor da transação (positivo ou negativo)

  @Column()
  type: 'deposit' | 'withdraw' | 'reservation';

  @Column({ nullable: true })
  description: string;

  @CreateDateColumn()
  createdAt: Date;
}
