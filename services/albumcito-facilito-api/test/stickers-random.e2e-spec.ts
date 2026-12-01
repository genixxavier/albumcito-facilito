import { ValidationPipe, type INestApplication } from '@nestjs/common';
import { Test } from '@nestjs/testing';
import request from 'supertest';
import type { App } from 'supertest/types.js';
import { AlbumsRepository } from '../src/albums/albums.repository.js';
import { AppModule } from '../src/app.module.js';

describe('GET /stickers/random (e2e)', () => {
  let app: INestApplication<App>;
  let albums: AlbumsRepository;

  beforeEach(async () => {
    const moduleRef = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();
    app = moduleRef.createNestApplication();
    app.useGlobalPipes(
      new ValidationPipe({ whitelist: true, transform: true }),
    );
    await app.init();
    albums = moduleRef.get(AlbumsRepository);
  });

  afterEach(async () => {
    vi.restoreAllMocks();
    await app.close();
  });

  it('200 con una estampa existente del catálogo, sin autenticación', async () => {
    const res = await request(app.getHttpServer())
      .get('/stickers/random')
      .expect(200);

    const album = albums.findAll().find((a) => a.id === res.body.albumId);
    expect(album).toBeDefined();
    expect(res.body.albumTitle).toBe(album?.title);
    expect(album?.stickers).toContainEqual({
      id: res.body.id,
      number: res.body.number,
      name: res.body.name,
    });
  });

  it('404 si el catálogo no tiene estampas', async () => {
    vi.spyOn(albums, 'findAll').mockReturnValue([]);

    await request(app.getHttpServer()).get('/stickers/random').expect(404);
  });

  it('sigue siendo público con un Authorization inválido o expirado', async () => {
    await request(app.getHttpServer())
      .get('/stickers/random')
      .set('Authorization', 'Bearer token-invalido')
      .expect(200);
    await request(app.getHttpServer())
      .get('/stickers/random')
      .set('Authorization', 'Basic !!!')
      .expect(200);
  });

  it('responde solo con id, number, name, albumId y albumTitle', async () => {
    const res = await request(app.getHttpServer()).get('/stickers/random');

    expect(Object.keys(res.body as object).sort()).toEqual([
      'albumId',
      'albumTitle',
      'id',
      'name',
      'number',
    ]);
  });

  it('/stickers/random no se interpreta como parámetro de /stickers/top', async () => {
    const top = await request(app.getHttpServer())
      .get('/stickers/top')
      .expect(200);
    const random = await request(app.getHttpServer())
      .get('/stickers/random')
      .expect(200);

    expect(Array.isArray(top.body)).toBe(true);
    expect(Array.isArray(random.body)).toBe(false);
    expect(random.body).toHaveProperty('albumTitle');
    for (const entry of top.body as object[]) {
      expect(entry).toHaveProperty('collectorCount');
    }
  });

  it('varias llamadas devuelven siempre estampas del catálogo', async () => {
    const catalog = albums.findAll();
    for (let i = 0; i < 20; i++) {
      const res = await request(app.getHttpServer())
        .get('/stickers/random')
        .expect(200);
      const album = catalog.find((a) => a.id === res.body.albumId);
      expect(album?.title).toBe(res.body.albumTitle);
      expect(album?.stickers.map((s) => s.id)).toContain(res.body.id);
    }
  });
});
