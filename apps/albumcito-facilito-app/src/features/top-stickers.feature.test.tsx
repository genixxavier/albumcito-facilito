import { describeFeature, loadFeature } from "@amiceli/vitest-cucumber";
import { cleanup, render, screen, within } from "@testing-library/react";
import TopStickersPage from "@/app/stickers/top/page";
import { getAlbums, getTopStickers, type TopSticker } from "@/lib/api";

vi.mock("@/lib/api", () => ({ getAlbums: vi.fn(), getTopStickers: vi.fn() }));

const feature = await loadFeature("src/features/top-stickers.feature");

function stickers(n: number): TopSticker[] {
  return Array.from({ length: n }, (_, i) => ({
    id: `s-${i + 1}`,
    number: i + 1,
    name: `Estampa ${i + 1}`,
    albumId: "cody-espacio",
    collectorCount: 3,
  }));
}

describeFeature(feature, ({ Scenario, BeforeEachScenario, AfterEachScenario }) => {
  BeforeEachScenario(() => {
    vi.mocked(getAlbums).mockResolvedValue([
      { id: "cody-espacio", title: "Cody en el espacio", description: "", stickerCount: 6, likeCount: 0 },
    ]);
  });
  AfterEachScenario(() => {
    cleanup();
    vi.resetAllMocks();
  });

  async function open(limit?: string) {
    const ui = await TopStickersPage({ searchParams: Promise.resolve(limit ? { limit } : {}) });
    render(ui);
  }

  // el mock respeta el límite como lo haría la API
  const sixStickers = () => {
    vi.mocked(getTopStickers).mockImplementation(async (limit = 5) => stickers(6).slice(0, limit));
  };

  Scenario("Ver el ranking con el límite por defecto", ({ Given, When, Then, And }) => {
    Given("el ranking tiene 6 estampas", sixStickers);
    When("abro la página de estampas populares", () => open());
    Then("veo el encabezado {string}", (_c, title: string) => {
      expect(screen.getByRole("heading", { level: 1, name: title })).toBeInTheDocument();
    });
    And("veo {number} tarjetas de estampas", (_c, n: number) => {
      expect(within(screen.getByRole("list", { name: "Estampas más populares" })).getAllByRole("listitem")).toHaveLength(n);
    });
    And("la primera tarjeta muestra {string} y {string}", (_c, pos: string, count: string) => {
      const first = screen.getAllByRole("listitem")[0];
      expect(first).toHaveTextContent(pos);
      expect(first).toHaveTextContent(count);
    });
  });

  Scenario("Elegir otro límite", ({ Given, When, Then, And }) => {
    Given("el ranking tiene 6 estampas", sixStickers);
    When("abro la página de estampas populares con límite {string}", (_c, l: string) => open(l));
    Then("se pide el ranking con límite {number}", (_c, n: number) => {
      expect(getTopStickers).toHaveBeenCalledWith(n);
    });
    And("veo {number} tarjetas de estampas", (_c, n: number) => {
      expect(within(screen.getByRole("list", { name: "Estampas más populares" })).getAllByRole("listitem")).toHaveLength(n);
    });
  });

  Scenario("Ignorar un límite inválido", ({ Given, When, Then }) => {
    Given("el ranking tiene 6 estampas", sixStickers);
    When("abro la página de estampas populares con límite {string}", (_c, l: string) => open(l));
    Then("se pide el ranking con límite {number}", (_c, n: number) => {
      expect(getTopStickers).toHaveBeenCalledWith(n);
    });
  });

  Scenario("Ranking vacío", ({ Given, When, Then }) => {
    Given("el ranking está vacío", () => {
      vi.mocked(getTopStickers).mockResolvedValue([]);
    });
    When("abro la página de estampas populares", () => open());
    Then("veo el mensaje {string}", (_c, msg: string) => {
      expect(screen.getByRole("status")).toHaveTextContent(msg);
    });
  });

  Scenario("Error de la API", ({ Given, When, Then }) => {
    Given("la API del ranking falla", () => {
      vi.mocked(getTopStickers).mockRejectedValue(new Error("500"));
    });
    When("abro la página de estampas populares", () => open());
    Then("veo la alerta {string}", (_c, msg: string) => {
      expect(screen.getByRole("alert")).toHaveTextContent(msg);
    });
  });
});
