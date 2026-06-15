import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { QuestionsRepository } from '../questions/questions.repository';
import { AnswersRepository, UpdateAnswerData } from './answers.repository';

const MIN_INCORRECT_ANSWERS = 3;

@Injectable()
export class AnswersService {
  constructor(
    private readonly answersRepository: AnswersRepository,
    private readonly questionsRepository: QuestionsRepository,
  ) {}

  async update(id: string, data: UpdateAnswerData) {
    const answer = await this.answersRepository.findById(id);

    if (!answer) {
      throw new NotFoundException('Cevap bulunamadı');
    }

    if (data.isCorrect === true && !answer.isCorrect) {
      throw new BadRequestException(
        'Yanlış bir cevap doğru olarak işaretlenemez',
      );
    }

    return this.answersRepository.update(id, data);
  }

  async remove(id: string, updatedById: string) {
    const answer = await this.answersRepository.findById(id);

    if (!answer) {
      throw new NotFoundException('Cevap bulunamadı');
    }

    const deactivatedAnswer = await this.answersRepository.deactivate(
      id,
      updatedById,
    );

    if (!answer.isCorrect) {
      const remainingIncorrectCount =
        await this.answersRepository.countActiveIncorrectAnswers(
          answer.questionId,
        );

      if (remainingIncorrectCount < MIN_INCORRECT_ANSWERS) {
        await this.questionsRepository.deactivate(
          answer.questionId,
          updatedById,
        );
      }
    }

    return deactivatedAnswer;
  }
}
