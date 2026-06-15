import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

export interface CreateGamerData {
  name: string;
  playedAt: Date;
}

@Injectable()
export class GamersRepository {
  constructor(private readonly prisma: PrismaService) {}

  create(data: CreateGamerData) {
    return this.prisma.gamer.create({ data });
  }
}
