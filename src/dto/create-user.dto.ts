import { IsEmail, IsEnum, IsNotEmpty, IsString, MinLength } from 'class-validator';

export enum UserRole {
    CLIENT = 'client',
    PROVIDER = 'provider',
}

export class CreateUserDto {
    @IsString()
    fullName: string;

    @IsString()
    @IsNotEmpty()
    nif: string;

    @IsEmail()
    email: string;

    @IsString()
    @MinLength(6)
    password: string;

    @IsEnum(UserRole)
    role: UserRole;

}