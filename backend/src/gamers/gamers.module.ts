import { Module } from '@nestjs/common';
import { GamersController } from './gamers.controller';
import { GamersRepository } from './gamers.repository';
import { GamersService } from './gamers.service';

@Module({
  controllers: [GamersController],
  providers: [GamersService, GamersRepository],
})
export class GamersModule {}
