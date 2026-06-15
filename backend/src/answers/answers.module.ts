import { Module } from '@nestjs/common';
import { QuestionsModule } from '../questions/questions.module';
import { AnswersController } from './answers.controller';
import { AnswersRepository } from './answers.repository';
import { AnswersService } from './answers.service';

@Module({
  imports: [QuestionsModule],
  controllers: [AnswersController],
  providers: [AnswersService, AnswersRepository],
})
export class AnswersModule {}
