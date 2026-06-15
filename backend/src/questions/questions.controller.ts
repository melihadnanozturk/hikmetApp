import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
  UseGuards,
} from '@nestjs/common';
import { CurrentAdmin } from '../common/decorators/current-admin.decorator';
import type { CurrentAdminPayload } from '../common/decorators/current-admin.decorator';
import { JwtAuthGuard } from '../common/guards/jwt-auth.guard';
import { CreateQuestionRequest } from './dto/create-question-request.dto';
import { UpdateQuestionRequest } from './dto/update-question-request.dto';
import { CreateQuestionData, UpdateQuestionData } from './questions.repository';
import { QuestionsService } from './questions.service';

@Controller('questions')
export class QuestionsController {
  constructor(private readonly questionsService: QuestionsService) {}

  @Get()
  async findAll() {
    return this.questionsService.findAll();
  }

  @Get(':id')
  async findOne(@Param('id') id: string) {
    return this.questionsService.findById(id);
  }

  @UseGuards(JwtAuthGuard)
  @Post()
  async create(
    @Body() body: CreateQuestionRequest,
    @CurrentAdmin() admin: CurrentAdminPayload,
  ) {
    const createQuestionData: CreateQuestionData = {
      text: body.text,
      level: body.level,
      createdById: admin.id,
      updatedById: admin.id,
      answers: body.answers.map((answer) => ({
        text: answer.text,
        isCorrect: answer.isCorrect,
        createdById: admin.id,
        updatedById: admin.id,
      })),
    };

    return this.questionsService.create(createQuestionData);
  }

  @UseGuards(JwtAuthGuard)
  @Patch(':id')
  async update(
    @Param('id') id: string,
    @Body() body: UpdateQuestionRequest,
    @CurrentAdmin() admin: CurrentAdminPayload,
  ) {
    const updateQuestionData: UpdateQuestionData = {
      text: body.text,
      level: body.level,
      isActive: body.isActive,
      updatedById: admin.id,
    };

    return this.questionsService.update(id, updateQuestionData);
  }

  @UseGuards(JwtAuthGuard)
  @Delete(':id')
  async remove(
    @Param('id') id: string,
    @CurrentAdmin() admin: CurrentAdminPayload,
  ) {
    return this.questionsService.remove(id, admin.id);
  }
}
