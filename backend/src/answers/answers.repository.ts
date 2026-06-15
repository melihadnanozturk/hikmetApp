import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

export interface UpdateAnswerData {
  text?: string;
  isCorrect?: boolean;
  updatedById: string;
}

@Injectable()
export class AnswersRepository {
  constructor(private readonly prisma: PrismaService) {}

  findById(id: string) {
    return this.prisma.answer.findUnique({ where: { id } });
  }

  update(id: string, data: UpdateAnswerData) {
    return this.prisma.answer.update({ where: { id }, data });
  }

  deactivate(id: string, updatedById: string) {
    return this.prisma.answer.update({
      where: { id },
      data: { isActive: false, updatedById },
    });
  }

  countActiveIncorrectAnswers(questionId: string) {
    return this.prisma.answer.count({
      where: { questionId, isCorrect: false, isActive: true },
    });
  }
}
