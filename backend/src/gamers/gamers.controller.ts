import { Body, Controller, Post } from '@nestjs/common';
import { CreateGamerRequest } from './dto/create-gamer-request.dto';
import { CreateGamerData } from './gamers.repository';
import { GamersService } from './gamers.service';

@Controller('gamers')
export class GamersController {
  constructor(private readonly gamersService: GamersService) {}

  @Post()
  async create(@Body() body: CreateGamerRequest) {
    const createGamerData: CreateGamerData = {
      name: body.name,
      playedAt: new Date(),
    };

    return this.gamersService.create(createGamerData);
  }
}
