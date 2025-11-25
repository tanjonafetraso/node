import { Controller, Post, Body } from '@nestjs/common';
import { AuthService } from './auth.service';
import { ApiTags } from '@nestjs/swagger';

@ApiTags('Auth')
@Controller('auth')
export class AuthController {
  constructor(private readonly auth: AuthService) {}

  @Post('signup')
  signup(@Body() dto: any) {
    return this.auth.signup(dto);
  }

  @Post('login')
  login(@Body() dto: any) {
    return this.auth.login(dto.email, dto.password);
  }
}
