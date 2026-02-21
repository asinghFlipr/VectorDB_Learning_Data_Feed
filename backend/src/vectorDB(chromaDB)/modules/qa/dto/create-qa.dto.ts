import { IsNumber, IsString } from "class-validator";

export class CreateQaDto {
  @IsString()
  question: string;

  @IsString()
  answer: string;

  @IsNumber()
  difficulty: number;

  @IsString()
  topic: string;
}