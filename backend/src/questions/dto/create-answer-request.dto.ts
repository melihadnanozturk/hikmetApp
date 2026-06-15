import { IsBoolean, IsNotEmpty, IsString, MaxLength } from 'class-validator';

export class CreateAnswerRequest {
  @IsString()
  @IsNotEmpty()
  @MaxLength(255)
  text: string;

  @IsBoolean()
  isCorrect: boolean;
}
