import {
  Controller,
  Get,
  NotFoundException,
  ParseIntPipe,
  Query,
} from '@nestjs/common';
import { resolveLimit } from '../common/limit.js';
import { CollectionService } from './collection.service.js';
import type { RandomSticker, TopSticker } from './collection.types.js';

@Controller('stickers')
export class StickersController {
  constructor(private readonly collection: CollectionService) {}

  @Get('top')
  top(
    @Query('limit', new ParseIntPipe({ optional: true })) limit?: number,
  ): TopSticker[] {
    return this.collection.top(resolveLimit(limit));
  }

  @Get('random')
  random(): RandomSticker {
    const sticker = this.collection.random();
    if (!sticker) throw new NotFoundException('No hay estampas en el catálogo');
    return sticker;
  }
}
