import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

export interface CreateQuestionAnswerData {
  text: string;
  isCorrect: boolean;
  createdById: string;
  updatedById: string;
}

export interface CreateQuestionData {
  text: string;
  level: number;
  createdById: string;
  updatedById: string;
  answers: CreateQuestionAnswerData[];
}

export interface UpdateQuestionData {
  text?: string;
  level?: number;
  isActive?: boolean;
  updatedById: string;
}

@Injectable()
export class QuestionsRepository {
  constructor(private readonly prisma: PrismaService) {}

  create(data: CreateQuestionData) {
    const { answers, ...questionData } = data;

    return this.prisma.question.create({
      data: {
        ...questionData,
        answers: {
          create: answers,
        },
      },
      include: { answers: true },
    });
  }

  findAll() {
    return this.prisma.question.findMany({
      include: { answers: true },
      orderBy: { createdAt: 'desc' },
    });
  }

  findById(id: string) {
    return this.prisma.question.findUnique({
      where: { id },
      include: { answers: true },
    });
  }

  update(id: string, data: UpdateQuestionData) {
    return this.prisma.question.update({
      where: { id },
      data,
      include: { answers: true },
    });
  }

  deactivate(id: string, updatedById: string) {
    return this.prisma.question.update({
      where: { id },
      data: { isActive: false, updatedById },
    });
  }
}
