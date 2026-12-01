import { cleanup, render, screen } from "@testing-library/react";
import Home from "@/app/page";
import { getAlbums, getTopAlbums, getTopStickers } from "@/lib/api";
import { getSession } from "@/lib/session";

vi.mock("@/lib/api", () => ({
  getAlbums: vi.fn(),
  getTopAlbums: vi.fn(),
  getTopStickers: vi.fn(),
  getMyLikes: vi.fn(),
}));
vi.mock("@/lib/session", () => ({ getSession: vi.fn() }));
vi.mock("@/app/actions", () => ({ toggleLikeAction: vi.fn() }));

describe("Home", () => {
  afterEach(() => cleanup());

  it("incluye el enlace 'Acerca de' hacia /about", async () => {
    vi.mocked(getSession).mockResolvedValue(undefined);
    vi.mocked(getAlbums).mockResolvedValue([]);
    vi.mocked(getTopAlbums).mockResolvedValue([]);
    vi.mocked(getTopStickers).mockResolvedValue([]);
    render(await Home());
    expect(screen.getByRole("link", { name: "Acerca de" })).toHaveAttribute("href", "/about");
  });
});
