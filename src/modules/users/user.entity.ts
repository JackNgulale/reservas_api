import { Column, Entity, OneToMany, PrimaryGeneratedColumn } from "typeorm";
import { ServiceEntity } from "../services/service.entity";
import { Exclude } from "class-transformer";
import { Reservation } from "../reservations/reservation.entity";
import { Transaction } from "../transaction/transaction.entity";

@Entity()
export class User {
    @PrimaryGeneratedColumn("uuid")
    id: string;

    @Column()
    fullName: string;

    @Column({ unique: true })
    nif: string;

    @Column({ unique: true })
    email: string;

    @Column()
    @Exclude()
    password: string;

    @Column()
    role: string;

    @Column({
        type: 'decimal',
        precision: 10,
        scale: 2,
        default: 0,
    })
    balance: number;

    @OneToMany(() => ServiceEntity, (service) => service.provider)
    services: ServiceEntity[];

    
  @OneToMany(() => Reservation, reservation => reservation.client)
  reservations: Reservation[];

  @OneToMany(() => Transaction, transaction => transaction.user)
  transactions: Transaction[];
}