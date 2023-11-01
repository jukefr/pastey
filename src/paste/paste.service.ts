import { Injectable } from '@nestjs/common';
import { CreatePasteDto, EditPasteDto } from './dto';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class PasteService {
  constructor(private prisma: PrismaService) {}

  public createPaste(userId: number, dto: CreatePasteDto) {}

  public getPasteById(pasteId: number) {}

  public editPasteById(userId: number, pasteId: number, dto: EditPasteDto) {}

  public deletePasteById(userId: number, pasteId: number) {}
}
