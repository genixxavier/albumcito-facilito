import { NotFoundException } from '@nestjs/common';
import { Test } from '@nestjs/testing';
import { CollectionService } from './collection.service.js';
import type { RandomSticker } from './collection.types.js';
import { StickersController } from './stickers.controller.js';

describe('StickersController', () => {
  let controller: StickersController;
  const random = vi.fn<() => RandomSticker | undefined>();

  beforeEach(async () => {
    random.mockReset();
    const moduleRef = await Test.createTestingModule({
      controllers: [StickersController],
      providers: [{ provide: CollectionService, useValue: { random } }],
    }).compile();
    controller = moduleRef.get(StickersController);
  });

  describe('random', () => {
    it('devuelve la estampa elegida', () => {
      const sticker: RandomSticker = {
        id: 'aventuras-1',
        number: 1,
        name: 'Cody despierta',
        albumId: 'cody-aventuras',
        albumTitle: 'Las aventuras de Cody',
      };
      random.mockReturnValue(sticker);
      expect(controller.random()).toEqual(sticker);
    });

    it('lanza NotFoundException si no hay estampas', () => {
      random.mockReturnValue(undefined);
      expect(() => controller.random()).toThrow(NotFoundException);
    });
  });
});
