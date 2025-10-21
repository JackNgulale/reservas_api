import { Module } from "@nestjs/common";
import { TypeOrmModule } from "@nestjs/typeorm";
import { ReservationsService } from "./reservations.service";
import { Reservation } from "./reservation.entity";
import { User } from "../users/user.entity";
import { ServiceEntity } from "../services/service.entity";
import { Transaction } from "../transaction/transaction.entity";
import { ReservationController } from "./reservation.controller";

@Module({
  imports: [
    TypeOrmModule.forFeature([
      Reservation,
      User,
      ServiceEntity,
      Transaction
    ])
  ],
  controllers: [ReservationController],
  providers: [ReservationsService],
  exports: [ReservationsService],
})
export class ReservationsModule {}
