import { IsEnum, IsNotEmpty, IsOptional, IsString } from 'class-validator';
import { PasteLanguage } from './language-enum';

export class EditPasteDto {
  @IsString()
  @IsOptional()
  public title?: string;

  @IsString()
  @IsOptional()
  public description?: string;

  @IsString()
  @IsOptional()
  @IsEnum(PasteLanguage)
  public language?: string;

  @IsString()
  @IsNotEmpty()
  @IsOptional()
  public content?: string;
}
