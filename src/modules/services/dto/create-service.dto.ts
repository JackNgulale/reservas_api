import { IsNotEmpty, IsString, IsNumber, Min } from "class-validator";

export class CreateServiceDto {
  @IsNotEmpty()
  @IsString()
  name: string;

  @IsString()
  description?: string;

  @IsNotEmpty()
  @IsNumber()
  @Min(0)
  price: number;

  @IsString()
  @IsNotEmpty()
  providerId: string; // ID do usuário prestador
}
