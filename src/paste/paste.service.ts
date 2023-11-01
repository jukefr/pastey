import { Injectable } from '@nestjs/common';
import { CreatePasteDto, EditPasteDto } from './dto';

@Injectable()
export class PasteService {
  public createPaste(userId: number, dto: CreatePasteDto) {}

  public getPasteById(pasteId: number) {}

  public editPasteById(userId: number, pasteId: number, dto: EditPasteDto) {}

  public deletePasteById(userId: number, pasteId: number) {}
}
