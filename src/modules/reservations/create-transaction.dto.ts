import { IsNotEmpty, IsNumber, IsString } from "class-validator";

export class CreateTransactionDto {
  @IsNotEmpty()
  @IsString()
  userId: string;

  @IsNotEmpty()
  @IsNumber()
  amount: number;

  @IsNotEmpty()
  @IsString()
  type: 'deposit' | 'withdraw' | 'reservation';

  @IsString()
  description?: string;
}
