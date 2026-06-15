import { IsBoolean, IsOptional, IsString, MaxLength } from 'class-validator';

export class UpdateAnswerRequest {
  @IsOptional()
  @IsString()
  @MaxLength(255)
  text?: string;

  @IsOptional()
  @IsBoolean()
  isCorrect?: boolean;
}
