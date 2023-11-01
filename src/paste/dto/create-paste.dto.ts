import { IsEnum, IsNotEmpty, IsOptional, IsString } from 'class-validator';
import { PasteLanguage } from './language-enum';

export class CreatePasteDto {
  @IsString()
  @IsNotEmpty()
  public title: string;

  @IsString()
  @IsOptional()
  public description?: string;

  @IsString()
  @IsOptional()
  @IsEnum(PasteLanguage)
  public language?: string;

  @IsNotEmpty()
  @IsString()
  public content: string;
}
