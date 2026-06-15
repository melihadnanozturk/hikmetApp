import { Injectable } from '@nestjs/common';
import { CreateGamerData, GamersRepository } from './gamers.repository';

@Injectable()
export class GamersService {
  constructor(private readonly gamersRepository: GamersRepository) {}

  async create(data: CreateGamerData) {
    return this.gamersRepository.create(data);
  }
}
