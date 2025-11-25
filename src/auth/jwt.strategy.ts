import { Injectable } from '@nestjs/common';
import { PassportStrategy } from '@nestjs/passport';
import { ExtractJwt, Strategy } from 'passport-jwt';

@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy) {
  constructor() {
    super({
      jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
      secretOrKey: '9c418c9e3a63fcd4a9b0f8ae22b74c3e4af80d22e6d65f1cead91df83c9c190d2fcd8af75e68e8cdb49fa39f9512f4d9b85c8139d6e9b8c715b6076dd3c39af1', // 🔐 mettre dans .env
    });
  }

  async validate(payload: any) {
    return { userId: payload.sub, email: payload.email };
  }
}
