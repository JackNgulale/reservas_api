import { Injectable, BadRequestException, NotFoundException } from "@nestjs/common";
import { Repository } from "typeorm";
import { InjectRepository } from "@nestjs/typeorm";
import { Reservation } from "./reservation.entity";
import { User } from "../users/user.entity";
import { ServiceEntity } from "../services/service.entity";
import { CreateReservationDto } from "./dto/create-reservation.dto";
import { Transaction } from "../transaction/transaction.entity";

@Injectable()
export class ReservationsService {
  constructor(
    @InjectRepository(Reservation) private readonly reservationRepository: Repository<Reservation>,
    @InjectRepository(User) private readonly userRepository: Repository<User>,
    @InjectRepository(ServiceEntity) private readonly serviceRepository: Repository<ServiceEntity>,
    @InjectRepository(Transaction) private readonly transactionRepository: Repository<Transaction>,
  ) {}

  // Cria uma reserva
  async createReservation(data: CreateReservationDto): Promise<any> {
    const client = await this.userRepository.findOne({ where: { id: data.clientId } });
    if (!client) throw new NotFoundException('Cliente não encontrado.');

    const service = await this.serviceRepository.findOne({
      where: { id: data.serviceId },
      relations: ['provider'],
    });
    if (!service) throw new NotFoundException('Serviço não encontrado.');

    if (Number(client.balance) < Number(service.price)) {
      throw new BadRequestException('Saldo insuficiente para esta reserva.');
    }

    client.balance = Number(client.balance) - Number(service.price);
    await this.userRepository.save(client);

    const reservation = this.reservationRepository.create({
      client,
      service,
      amount: service.price,
      status: 'pending',
    });
    const savedReservation = await this.reservationRepository.save(reservation);

    const transaction = this.transactionRepository.create({
      user: client,
      amount: -service.price,
      type: 'reservation',
      description: `Reserva do serviço: ${service.name}`,
    });
    await this.transactionRepository.save(transaction);

    return {
      id: savedReservation.id,
      amount: savedReservation.amount,
      status: savedReservation.status,
      createdAt: savedReservation.createdAt,
      service: {
        id: service.id,
        name: service.name,
        description: service.description,
        price: service.price,
        provider: {
          id: service.provider.id,
          fullName: service.provider.fullName,
          role: service.provider.role,
        },
      },
    };
  }

  // Cancela uma reserva
  async cancelReservation(reservationId: number): Promise<any> {
    const reservation = await this.reservationRepository.findOne({
      where: { id: reservationId },
      relations: ['client', 'service', 'service.provider'],
    });
    if (!reservation) throw new NotFoundException('Reserva não encontrada.');

    if (reservation.status !== 'pending') {
      throw new BadRequestException('Apenas reservas pendentes podem ser canceladas.');
    }

    // Atualiza o status da reserva
    reservation.status = 'cancelled';
    await this.reservationRepository.save(reservation);

    // Reembolsa o valor ao cliente
    const client = reservation.client;
    client.balance = Number(client.balance) + Number(reservation.amount);
    await this.userRepository.save(client);

    // Cria uma transação de reembolso (registrada como 'deposit' conforme Transaction.type)
    const transaction = this.transactionRepository.create({
      user: client,
      amount: reservation.amount,
      type: 'deposit',
      description: `Reembolso da reserva do serviço: ${reservation.service.name}`,
    });
    await this.transactionRepository.save(transaction);

    return {
      id: reservation.id,
      status: reservation.status,
      refundedAmount: reservation.amount,
      service: {
        id: reservation.service.id,
        name: reservation.service.name,
        provider: {
          id: reservation.service.provider.id,
          fullName: reservation.service.provider.fullName,
          role: reservation.service.provider.role,
        },
      },
    };
  }
}
