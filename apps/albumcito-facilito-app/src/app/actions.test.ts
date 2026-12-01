import { getRandomStickerAction } from "@/app/actions";
import { getRandomSticker } from "@/lib/api";

vi.mock("next/navigation", () => ({ redirect: vi.fn() }));
vi.mock("@/lib/session", () => ({
  clearSession: vi.fn(),
  getSession: vi.fn(),
  setSession: vi.fn(),
}));
vi.mock("@/lib/api", () => ({
  addToCollection: vi.fn(),
  getRandomSticker: vi.fn(),
  login: vi.fn(),
  setAlbumLike: vi.fn(),
  signup: vi.fn(),
}));

describe("getRandomStickerAction", () => {
  afterEach(() => vi.restoreAllMocks());

  it("devuelve la estampa cuando la API responde", async () => {
    const sticker = { id: "s1", number: 1, name: "Cody", albumId: "a", albumTitle: "A" };
    vi.mocked(getRandomSticker).mockResolvedValue(sticker);
    await expect(getRandomStickerAction()).resolves.toEqual({ ok: true, sticker });
  });

  it("registra el error y devuelve un mensaje genérico si la API falla", async () => {
    const spy = vi.spyOn(console, "error").mockImplementation(() => {});
    vi.mocked(getRandomSticker).mockRejectedValue(new Error("secreto interno"));
    const result = await getRandomStickerAction();
    expect(result).toEqual({
      ok: false,
      error: "No se pudo obtener una estampa. Inténtalo de nuevo.",
    });
    expect(spy).toHaveBeenCalled();
  });
});
