import { IsNotEmpty, IsString, MaxLength } from 'class-validator';

export class CreateGamerRequest {
  @IsString()
  @IsNotEmpty()
  @MaxLength(255)
  name: string;
}
