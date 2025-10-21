import { Body, Controller, Post, Put } from "@nestjs/common";
import { ReservationsService } from "./reservations.service";
import { CreateReservationDto } from "./dto/create-reservation.dto";
import { CancelReservationDto } from "./dto/ancel-reservation.dto";

@Controller("reservations")
export class ReservationController {
    // Lógica do controller de reservas será implementada aqui

    constructor(private readonly reservationService: ReservationsService) { }

    @Post()
    async create(@Body() data: CreateReservationDto) {
        return this.reservationService.createReservation(data);
    }

    @Put("cancel")
    async cancel(@Body() data: CancelReservationDto) {
        return this.reservationService.cancelReservation(data.reservationId);
    }
}