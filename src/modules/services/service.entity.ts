import { Entity, PrimaryGeneratedColumn, Column, ManyToOne } from "typeorm";
import { User } from "../users/user.entity";

@Entity()
export class ServiceEntity {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  name: string;

  @Column("text", { nullable: true })
  description?: string;

  @Column("decimal", { precision: 10, scale: 2 })
  price: number;

  @Column("boolean", { default: true })
  isActive: boolean;

  // Relação com o prestador (User)
  @ManyToOne(() => User, (user) => user.services, { onDelete: 'CASCADE' })
  provider: User;
}
