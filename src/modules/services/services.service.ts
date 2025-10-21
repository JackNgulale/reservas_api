import { Injectable, NotFoundException } from "@nestjs/common";
import { Repository } from "typeorm";
import { InjectRepository } from "@nestjs/typeorm";
import { ServiceEntity } from "./service.entity";
import { User } from "../users/user.entity";
import { CreateServiceDto } from "./dto/create-service.dto";

@Injectable()
export class ServicesService {
  constructor(
    @InjectRepository(ServiceEntity)
    private readonly serviceRepository: Repository<ServiceEntity>,

    @InjectRepository(User)
    private readonly userRepository: Repository<User>,
  ) {}

  async create(data: CreateServiceDto): Promise<ServiceEntity> {
    const provider = await this.userRepository.findOne({
      where: { id: data.providerId },
    });

    if (!provider) {
      throw new NotFoundException("Prestador não encontrado.");
    }

    const newService = this.serviceRepository.create({
      name: data.name,
      description: data.description,
      price: data.price,
      provider,
    });

    const savedService = await this.serviceRepository.save(newService);

    // Remove dados sensíveis do provider, se houver
    const { provider: _, ...serviceWithoutProvider } = savedService;
    return serviceWithoutProvider as ServiceEntity;
  }

  async update(id: number, data: Partial<CreateServiceDto>): Promise<ServiceEntity> {
    const service = await this.serviceRepository.findOne({ where: { id } });
    if (!service) {
      throw new NotFoundException("Serviço não encontrado.");
    }

    Object.assign(service, data);
    const updatedService = await this.serviceRepository.save(service);

    const { provider: _, ...serviceWithoutProvider } = updatedService;
    return serviceWithoutProvider as ServiceEntity;
  }

  // ✅ Novo método para listar todos os serviços
  async getAllServices(): Promise<any[]> {
    const services = await this.serviceRepository.find({
      relations: ["provider"], // inclui o prestador do serviço
      order: { id: "DESC" }, // ordena do mais recente para o mais antigo (opcional)
    });

    // Remove informações sensíveis do provider (ex: senha)
    return services.map(({ provider, ...rest }) => ({
      ...rest,
      provider: provider
        ? {
            id: provider.id,
            // Use fullName from User entity; fall back to name if present
            fullName: (provider as any).fullName ?? (provider as any).name ?? null,
            email: provider.email,
            role: provider.role,
          }
        : null,
    }));
  }
}
