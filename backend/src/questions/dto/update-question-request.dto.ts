import { IsBoolean, IsInt, IsOptional, IsString, Min } from 'class-validator';

export class UpdateQuestionRequest {
  @IsOptional()
  @IsString()
  text?: string;

  @IsOptional()
  @IsInt()
  @Min(1)
  level?: number;

  @IsOptional()
  @IsBoolean()
  isActive?: boolean;
}
