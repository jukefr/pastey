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
  ) {}

  @Get(':id')
  public getPasteById(@Param('id', ParseIntPipe) pasteId: number) {}

  @UseGuards(JwtGuard)
  @Patch(':id')
  public editPasteById(
    @GetUser('id') userId: number,
    @Param('id', ParseIntPipe) pasteId: number,
    @Body() dto: EditPasteDto,
  ) {}

  @UseGuards(JwtGuard)
  @Delete(':id')
  public deletePasteById(
    @GetUser('id') userId: number,
    @Param('id', ParseIntPipe) pasteId: number,
  ) {}
}
