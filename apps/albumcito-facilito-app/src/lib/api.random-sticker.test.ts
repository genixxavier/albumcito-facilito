import { getRandomSticker } from "@/lib/api";

describe("getRandomSticker", () => {
  const fetchMock = vi.fn();
  beforeEach(() => vi.stubGlobal("fetch", fetchMock));
  afterEach(() => {
    fetchMock.mockReset();
    vi.unstubAllGlobals();
  });

  it("pide /stickers/random sin caché y devuelve el JSON", async () => {
    const sticker = { id: "s1", number: 1, name: "Cody", albumId: "a", albumTitle: "A" };
    fetchMock.mockResolvedValue({ ok: true, status: 200, json: async () => sticker });
    await expect(getRandomSticker()).resolves.toEqual(sticker);
    const [url, init] = fetchMock.mock.calls[0];
    expect(String(url)).toMatch(/\/stickers\/random$/);
    expect(init).toMatchObject({ cache: "no-store" });
  });

  it("lanza un error si la API responde 404", async () => {
    fetchMock.mockResolvedValue({ ok: false, status: 404, json: async () => ({}) });
    await expect(getRandomSticker()).rejects.toThrow(/404/);
  });
});
