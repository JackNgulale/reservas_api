import { Body, Controller, Get, Param, Post } from "@nestjs/common";
import { ReservationsService } from "../reservations/reservations.service";
import { CreateTransactionDto } from "../reservations/create-transaction.dto";
import { TransactionsService } from "./transactions.service";

@Controller("transactions")
export class TransactionsController {
    // Lógica do controller de reservas será implementada aqui

    constructor(private readonly transactionsService: TransactionsService) {}

    @Post()
    async create(@Body() data: CreateTransactionDto) {
        return this.transactionsService.createTransaction(data);
    }

    @Get(":userId")
    async getUserTransactions(@Param("userId") userId: string) {
        return this.transactionsService.getUserTransactions(userId);
    }
}