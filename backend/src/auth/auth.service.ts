import { Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';
import { AuthRepository } from './auth.repository';

export interface LoginData {
  name: string;
  password: string;
}

@Injectable()
export class AuthService {
  constructor(
    private readonly authRepository: AuthRepository,
    private readonly jwtService: JwtService,
  ) {}

  async login(data: LoginData) {
    const admin = await this.authRepository.findActiveAdminByName(data.name);

    if (!admin) {
      throw new UnauthorizedException('Kullanıcı adı veya şifre hatalı');
    }

    const isPasswordValid = await bcrypt.compare(
      data.password,
      admin.passwordHash,
    );

    if (!isPasswordValid) {
      throw new UnauthorizedException('Kullanıcı adı veya şifre hatalı');
    }

    const accessToken = this.jwtService.sign({
      sub: admin.id,
      name: admin.name,
    });

    return {
      accessToken,
      admin: {
        id: admin.id,
        name: admin.name,
      },
    };
  }

  logout() {
    return { message: 'Çıkış yapıldı' };
  }
}
