import { Injectable, NotFoundException } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";
import { Transaction } from "./transaction.entity";
import { User } from "../users/user.entity";
import { CreateTransactionDto } from "../reservations/create-transaction.dto";

@Injectable()
export class TransactionsService {
    constructor(
        @InjectRepository(Transaction) private readonly transactionRepository: Repository<Transaction>,
        @InjectRepository(User) private readonly userRepository: Repository<User>,
    ) { }

    // Cria uma nova transação
    async createTransaction(data: CreateTransactionDto): Promise<Partial<Transaction>> {
        const user = await this.userRepository.findOne({ where: { id: data.userId } });
        if (!user) {
            throw new NotFoundException('Usuário não encontrado.');
        }

        // Convertendo saldo e valor para number, garantindo precisão mínima
        const currentBalance = Number(user.balance);
        const amount = Number(data.amount);

        // Ajusta saldo do usuário
        if (data.type === 'deposit') {
            user.balance = currentBalance + amount;
        } else if (data.type === 'withdraw') {
            if (currentBalance < amount) {
                throw new Error('Saldo insuficiente.');
            }
            user.balance = currentBalance - amount;
        }

        await this.userRepository.save(user);

        // Cria a transação
        const transaction = this.transactionRepository.create({
            amount: amount,
            type: data.type,
            description: data.description ?? undefined,
            user: user,
        });

        const saved = await this.transactionRepository.save(transaction);

        // Retorna somente os dados da transação
        return {
            id: saved.id,
            amount: saved.amount,
            type: saved.type,
            description: saved.description,
            createdAt: saved.createdAt,
        };
    }


    // Retorna todas as transações de um usuário
    async getUserTransactions(userId: string): Promise<Transaction[]> {
        const user = await this.userRepository.findOne({ where: { id: userId } });
        if (!user) {
            throw new NotFoundException('Usuário não encontrado.');
        }

        return this.transactionRepository.find({
            where: { user: { id: userId } },
            order: { createdAt: 'DESC' },
        });
    }
}
