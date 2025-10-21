import { Body, Controller, Get, Param, Post, Put } from "@nestjs/common";
import { ServicesService } from "./services.service";
import { CreateServiceDto } from "./dto/create-service.dto";
import { UpdateServiceDto } from "./dto/update-service.dto";

@Controller("services")
export class ServiceController {
    constructor(private readonly serviceService: ServicesService) {}
    
    @Post()
    async create(@Body() data: CreateServiceDto) {
        return this.serviceService.create(data);
    }

    @Put(":id")
    async update(@Param("id") id: number, @Body() data: UpdateServiceDto) {
        return this.serviceService.update(id, data);
    }

    @Get()
    async getAll() {
        return this.serviceService.getAllServices();
    }
}