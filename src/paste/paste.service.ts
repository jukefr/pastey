import {
  ForbiddenException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { CreatePasteDto, EditPasteDto } from './dto';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class PasteService {
  constructor(private prisma: PrismaService) {}

  public async createPaste(userId: number, dto: CreatePasteDto) {
    const paste = await this.prisma.paste.create({
      data: {
        ...dto,
        userId,
      },
    });
    return paste;
  }

  public async getPasteById(pasteId: number) {
    const paste = await this.prisma.paste.findUnique({
      where: {
        id: pasteId,
      },
    });
    if (!paste) {
      throw new NotFoundException('Paste not found.');
    }
    return paste;
  }

  public async editPasteById(
    userId: number,
    pasteId: number,
    dto: EditPasteDto,
  ) {
    const paste = await this.prisma.paste.findUnique({
      where: {
        id: pasteId,
      },
    });
    if (!paste) {
      throw new NotFoundException('Paste not found.');
    }
    if (paste.userId !== userId) {
      throw new ForbiddenException('You do not own this paste.');
    }
    const edited = await this.prisma.paste.update({
      where: {
        id: pasteId,
      },
      data: { ...dto },
    });
    return edited;
  }

  public async deletePasteById(userId: number, pasteId: number) {
    const paste = await this.prisma.paste.findUnique({
      where: {
        id: pasteId,
      },
    });
    if (!paste) {
      throw new NotFoundException('Paste not found.');
    }
    if (paste.userId !== userId) {
      throw new ForbiddenException('You do not own this paste.');
    }
    return this.prisma.paste.delete({
      where: {
        id: pasteId,
      },
    });
  }
}
