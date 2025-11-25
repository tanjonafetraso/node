import { Module } from '@nestjs/common';
import { JwtModule } from '@nestjs/jwt';
import { PassportModule } from '@nestjs/passport';
import { AuthService } from './auth.service';
import { AuthController } from './auth.controller';
import { UserModule } from 'src/user/user.module';
import { JwtStrategy } from './jwt.strategy';


@Module({
  imports: [
    UserModule,
    PassportModule,
    JwtModule.register({
      secret: '9c418c9e3a63fcd4a9b0f8ae22b74c3e4af80d22e6d65f1cead91df83c9c190d2fcd8af75e68e8cdb49fa39f9512f4d9b85c8139d6e9b8c715b6076dd3c39af1',  // 🔐 à mettre dans .env !!!
      signOptions: { expiresIn: '7d' },
    }),
  ],
  controllers: [AuthController],
  providers: [AuthService, JwtStrategy],
  exports: [AuthService],
})
export class AuthModule {}
 