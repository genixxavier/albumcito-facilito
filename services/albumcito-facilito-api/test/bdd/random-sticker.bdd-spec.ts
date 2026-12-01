import { Test } from '@nestjs/testing';
import type { INestApplication } from '@nestjs/common';
import { describeFeature, loadFeature } from '@amiceli/vitest-cucumber';
import request from 'supertest';
import type { App } from 'supertest/types.js';
import { AlbumsRepository } from '../../src/albums/albums.repository.js';
import { AppModule } from '../../src/app.module.js';
import type { RandomSticker } from '../../src/collection/collection.types.js';

const feature = await loadFeature('test/features/random-sticker.feature');

describeFeature(feature, ({ Scenario, AfterEachScenario }) => {
  let app: INestApplication<App>;
  let albums: AlbumsRepository;
  let response: request.Response;

  const startApi = async (emptyCatalog = false) => {
    const moduleRef = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();
    app = moduleRef.createNestApplication();
    await app.init();
    albums = moduleRef.get(AlbumsRepository);
    if (emptyCatalog) vi.spyOn(albums, 'findAll').mockReturnValue([]);
  };
  const get = async (path: string) => {
    response = await request(app.getHttpServer()).get(path);
  };
  const expectStatus = (status: number) => {
    expect(response.status).toBe(status);
  };

  AfterEachScenario(async () => {
    vi.restoreAllMocks();
    await app.close();
  });

  Scenario('Estampa devuelta', ({ Given, When, Then, And }) => {
    Given('la API está en ejecución', () => startApi());
    When('hago una petición GET a {string}', async (_ctx, path: string) =>
      get(path),
    );
    Then('recibo el estado {number}', (_ctx, status: number) =>
      expectStatus(status),
    );
    And('la estampa tiene número y nombre', () => {
      const sticker = response.body as RandomSticker;
      expect(typeof sticker.number).toBe('number');
      expect(sticker.name).toEqual(expect.any(String));
      expect(sticker.name).not.toBe('');
    });
    And('la estampa indica su álbum', () => {
      const sticker = response.body as RandomSticker;
      expect(sticker.albumId).toEqual(expect.any(String));
      expect(sticker.albumTitle).toEqual(expect.any(String));
    });
    And('la estampa pertenece al catálogo', () => {
      const sticker = response.body as RandomSticker;
      const album = albums.findAll().find((a) => a.id === sticker.albumId);
      expect(album?.title).toBe(sticker.albumTitle);
      expect(album?.stickers.map((s) => s.id)).toContain(sticker.id);
    });
  });

  Scenario('Sin sesión', ({ Given, When, Then }) => {
    Given('la API está en ejecución', () => startApi());
    When(
      'hago una petición GET a {string} sin credenciales',
      async (_ctx, path: string) => {
        // Sin cabecera Authorization: el endpoint debe ser público.
        response = await request(app.getHttpServer()).get(path);
        expect(response.request.header).not.toHaveProperty('Authorization');
      },
    );
    Then('recibo el estado {number}', (_ctx, status: number) =>
      expectStatus(status),
    );
  });

  Scenario('Catálogo vacío', ({ Given, When, Then }) => {
    Given('la API está en ejecución con un catálogo vacío', () =>
      startApi(true),
    );
    When('hago una petición GET a {string}', async (_ctx, path: string) =>
      get(path),
    );
    Then('recibo el estado {number}', (_ctx, status: number) =>
      expectStatus(status),
    );
  });
});
