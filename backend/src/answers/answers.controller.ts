import {
  Body,
  Controller,
  Delete,
  Param,
  Patch,
  UseGuards,
} from '@nestjs/common';
import { CurrentAdmin } from '../common/decorators/current-admin.decorator';
import type { CurrentAdminPayload } from '../common/decorators/current-admin.decorator';
import { JwtAuthGuard } from '../common/guards/jwt-auth.guard';
import { AnswersService } from './answers.service';
import { UpdateAnswerData } from './answers.repository';
import { UpdateAnswerRequest } from './dto/update-answer-request.dto';

@UseGuards(JwtAuthGuard)
@Controller('answers')
export class AnswersController {
  constructor(private readonly answersService: AnswersService) {}

  @Patch(':id')
  async update(
    @Param('id') id: string,
    @Body() body: UpdateAnswerRequest,
    @CurrentAdmin() admin: CurrentAdminPayload,
  ) {
    const updateAnswerData: UpdateAnswerData = {
      text: body.text,
      isCorrect: body.isCorrect,
      updatedById: admin.id,
    };

    return this.answersService.update(id, updateAnswerData);
  }

  @Delete(':id')
  async remove(
    @Param('id') id: string,
    @CurrentAdmin() admin: CurrentAdminPayload,
  ) {
    return this.answersService.remove(id, admin.id);
  }
}
