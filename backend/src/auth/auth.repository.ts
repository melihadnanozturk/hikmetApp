import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class AuthRepository {
  constructor(private readonly prisma: PrismaService) {}

  findActiveAdminByName(name: string) {
    return this.prisma.admin.findFirst({
      where: { name, isActive: true },
    });
  }

  findActiveAdminById(id: string) {
    return this.prisma.admin.findFirst({
      where: { id, isActive: true },
    });
  }
}
