import { Controller, Module } from "@nestjs/common";
import { TypeOrmModule } from "@nestjs/typeorm";
import { ServiceEntity } from "./service.entity";
import { ServiceController } from "./service.controller";
import { ServicesService } from "./services.service";
import { User } from "../users/user.entity";

@Module({
    imports: [TypeOrmModule.forFeature([ServiceEntity, User])],
    controllers: [ServiceController],
    providers: [ServicesService],
    exports: [ServicesService],
})
export class ServicesModule {}