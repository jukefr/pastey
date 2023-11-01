import {
  Controller,
  Delete,
  Get,
  Param,
  ParseIntPipe,
  Patch,
  Post,
  UseGuards,
  Body,
  HttpCode,
  HttpStatus,
} from '@nestjs/common';
import { JwtGuard } from '../auth/guard';
import { PasteService } from './paste.service';
import { GetUser } from '../auth/decorator';
import { CreatePasteDto, EditPasteDto } from './dto';

@Controller('pastes')
export class PasteController {
  constructor(private pasteService: PasteService) {}

  @UseGuards(JwtGuard)
  @Post()
  public createPaste(
    @GetUser('id') userId: number,
    @Body() dto: CreatePasteDto,
  ) {
    return this.pasteService.createPaste(userId, dto);
  }

  @Get(':id')
  public getPasteById(@Param('id', ParseIntPipe) pasteId: number) {
    return this.pasteService.getPasteById(pasteId);
  }

  @UseGuards(JwtGuard)
  @Patch(':id')
  public editPasteById(
    @GetUser('id') userId: number,
    @Param('id', ParseIntPipe) pasteId: number,
    @Body() dto: EditPasteDto,
  ) {
    return this.pasteService.editPasteById(userId, pasteId, dto);
  }

  @UseGuards(JwtGuard)
  @HttpCode(HttpStatus.NO_CONTENT)
  @Delete(':id')
  public deletePasteById(
    @GetUser('id') userId: number,
    @Param('id', ParseIntPipe) pasteId: number,
  ) {
    return this.pasteService.deletePasteById(userId, pasteId);
  }
}
