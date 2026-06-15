import { Injectable, UnauthorizedException } from '@nestjs/common';
import { PassportStrategy } from '@nestjs/passport';
import { ExtractJwt, Strategy } from 'passport-jwt';
import { AuthRepository } from '../auth.repository';
import { CurrentAdminPayload } from '../../common/decorators/current-admin.decorator';

interface JwtPayload {
  sub: string;
  name: string;
}

@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy) {
  constructor(private readonly authRepository: AuthRepository) {
    super({
      jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
      ignoreExpiration: false,
      secretOrKey: process.env.JWT_SECRET ?? 'hikmet-secret',
    });
  }

  async validate(payload: JwtPayload): Promise<CurrentAdminPayload> {
    const admin = await this.authRepository.findActiveAdminById(payload.sub);

    if (!admin) {
      throw new UnauthorizedException();
    }

    return { id: admin.id, name: admin.name };
  }
}
