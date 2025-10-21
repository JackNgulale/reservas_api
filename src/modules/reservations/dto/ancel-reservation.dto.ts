// src/modules/reservations/dto/cancel-reservation.dto.ts
import { IsNotEmpty, IsNumber } from "class-validator";

export class CancelReservationDto {
  @IsNumber()
  @IsNotEmpty()
  reservationId: number;
}
