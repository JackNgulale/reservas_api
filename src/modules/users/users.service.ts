import { BadRequestException, Injectable, NotFoundException } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { User } from "./user.entity";
import { Repository, FindOptionsWhere } from "typeorm";
import { CreateUserDto } from "src/dto/create-user.dto";
import * as bcrypt from 'bcrypt';
import { UpdateUserDto } from "./dto/update-user.dto";

@Injectable()
export class UsersService {
  constructor(
    @InjectRepository(User) private readonly userRepository: Repository<User>
  ) { }

  async create(data: CreateUserDto): Promise<User> {
    await this.checkEmailAndNif(data.email, data.nif);

    const hashPassword = await bcrypt.hash(data.password, 10);

    const newUser = this.userRepository.create({
      fullName: data.fullName,
      nif: data.nif,
      email: data.email,
      password: hashPassword,
      role: data.role,
    });

    return this.userRepository.save(newUser);
  }

  async update(id: string, data: UpdateUserDto): Promise<User> {
    const user = await this.userRepository.findOne({ where: { id } });
    if (!user) {
      throw new NotFoundException('Usuário não encontrado.');
    }

    // Verifica duplicidade apenas se email ou nif forem diferentes
    if ((data.email && data.email !== user.email) || (data.nif && data.nif !== user.nif)) {
      await this.checkEmailAndNif(data.email, data.nif, id);
    }

    if (data.password) {
      user.password = await bcrypt.hash(data.password, 10);
    }

    user.fullName = data.fullName ?? user.fullName;
    user.email = data.email ?? user.email;
    user.nif = data.nif ?? user.nif;
    user.role = data.role ?? user.role;

    return this.userRepository.save(user);
  }

  /** Retorna um usuário pelo email */
  async findByEmail(email: string): Promise<User | null> {
    return this.userRepository.findOne({ where: { email } });
  }

  /** Retorna um usuário pelo ID */
  async findById(id: string): Promise<User | null> {
    return this.userRepository.findOne({ where: { id } });
  }

  /**
   * Função privada para checar duplicidade de email e NIF
   * @param email Email a verificar
   * @param nif NIF a verificar
   * @param ignoreId Id do usuário a ignorar (para updates)
   */
  private async checkEmailAndNif(email?: string, nif?: string, ignoreId?: string) {
    if (!email && !nif) return;

    const whereConditions: FindOptionsWhere<User>[] = [];

    if (email) whereConditions.push({ email });
    if (nif) whereConditions.push({ nif });

    const existingUser = await this.userRepository.findOne({ 
      where: whereConditions 
    });

    if (existingUser && (!ignoreId || existingUser.id !== ignoreId)) {
      if (email && existingUser.email === email) {
        throw new BadRequestException('Email já cadastrado.');
      }
      if (nif && existingUser.nif === nif) {
        throw new BadRequestException('NIF já cadastrado.');
      }
    }
  }
}
