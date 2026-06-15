import { Type } from 'class-transformer';
import {
  ArrayMinSize,
  IsArray,
  IsInt,
  IsNotEmpty,
  IsString,
  Min,
  ValidateNested,
} from 'class-validator';
import { CreateAnswerRequest } from './create-answer-request.dto';

export class CreateQuestionRequest {
  @IsString()
  @IsNotEmpty()
  text: string;

  @IsInt()
  @Min(1)
  level: number;

  @IsArray()
  @ArrayMinSize(4)
  @ValidateNested({ each: true })
  @Type(() => CreateAnswerRequest)
  answers: CreateAnswerRequest[];
}
