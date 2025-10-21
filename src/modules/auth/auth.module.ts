import { Module } from '@nestjs/common';
import { JwtModule } from '@nestjs/jwt';
import { PassportModule } from '@nestjs/passport';
import { AuthService } from './auth.service';
import { AuthController } from './auth.controller';
import { UsersModule } from '../users/users.module';
import { JwtStrategy } from './jwt.strategy';

// Normalize JWT_EXPIRES_IN to either a number or a value compatible with the signer
const jwtExpiresInEnv = process.env.JWT_EXPIRES_IN;
const jwtExpiresIn: number | string | undefined = jwtExpiresInEnv
  ? (isNaN(Number(jwtExpiresInEnv)) ? (jwtExpiresInEnv as unknown as string) : Number(jwtExpiresInEnv))
  : undefined;

@Module({
  imports: [
    UsersModule,
    PassportModule,
    JwtModule.register({
      secret: process.env.JWT_SECRET || 'defaultSecretKey', // recomendado usar .env
      // cast to any to satisfy JwtModule typing which expects number | StringValue | undefined
      signOptions: { expiresIn: (jwtExpiresIn ?? '1h') as any },
    }),
  ],
  controllers: [AuthController],
  providers: [AuthService, JwtStrategy],
  exports: [AuthService],
})
export class AuthModule {}
