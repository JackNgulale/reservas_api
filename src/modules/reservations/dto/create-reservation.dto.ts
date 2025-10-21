import { IsNotEmpty, IsUUID, IsNumber } from "class-validator";

export class CreateReservationDto {
  @IsNotEmpty()
  @IsUUID()
  clientId: string; // ID do usuário que está fazendo a reserva

  @IsNotEmpty()
  @IsNumber()
  serviceId: number; // ID do serviço que será reservado
}
