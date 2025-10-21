import { Entity, Column, PrimaryGeneratedColumn, ManyToOne, CreateDateColumn } from "typeorm";
import { User } from "../users/user.entity";
import { ServiceEntity } from "../services/service.entity";

@Entity()
export class Reservation {
  @PrimaryGeneratedColumn()
  id: number;

  @ManyToOne(() => User, user => user.reservations)
  client: User;

  @ManyToOne(() => ServiceEntity)
  service: ServiceEntity;

  @Column({ type: 'decimal', precision: 10, scale: 2 })
  amount: number; // valor da reserva (preço do serviço)

  @CreateDateColumn()
  createdAt: Date;

  @Column({ default: 'pending' })
  status: 'pending' | 'completed' | 'cancelled';
}
