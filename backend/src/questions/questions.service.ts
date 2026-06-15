import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import {
  CreateQuestionAnswerData,
  CreateQuestionData,
  QuestionsRepository,
  UpdateQuestionData,
} from './questions.repository';

const MIN_INCORRECT_ANSWERS = 3;
const MAX_CORRECT_ANSWERS = 1;

@Injectable()
export class QuestionsService {
  constructor(private readonly questionsRepository: QuestionsRepository) {}

  async create(data: CreateQuestionData) {
    this.validateAnswers(data.answers);

    return this.questionsRepository.create(data);
  }

  async findAll() {
    return this.questionsRepository.findAll();
  }

  async findById(id: string) {
    const question = await this.questionsRepository.findById(id);

    if (!question) {
      throw new NotFoundException('Soru bulunamadı');
    }

    return question;
  }

  async update(id: string, data: UpdateQuestionData) {
    await this.findById(id);

    return this.questionsRepository.update(id, data);
  }

  async remove(id: string, updatedById: string) {
    await this.findById(id);

    return this.questionsRepository.deactivate(id, updatedById);
  }

  private validateAnswers(answers: CreateQuestionAnswerData[]) {
    const correctCount = answers.filter((answer) => answer.isCorrect).length;
    const incorrectCount = answers.length - correctCount;

    if (correctCount !== MAX_CORRECT_ANSWERS) {
      throw new BadRequestException(
        'Her soru için tam olarak 1 doğru cevap olmalı',
      );
    }

    if (incorrectCount < MIN_INCORRECT_ANSWERS) {
      throw new BadRequestException(
        'Her soru için en az 3 yanlış cevap olmalı',
      );
    }
  }
}
