import { describeFeature, loadFeature } from "@amiceli/vitest-cucumber";
import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import AboutPage from "@/app/about/page";
import { getRandomStickerAction } from "@/app/actions";
import { addToCollection } from "@/lib/api";
import { getSession } from "@/lib/session";

vi.mock("next/navigation", () => ({ redirect: vi.fn() }));
vi.mock("@/app/actions", () => ({ getRandomStickerAction: vi.fn(), toggleLikeAction: vi.fn() }));
vi.mock("@/lib/api", () => ({ addToCollection: vi.fn() }));
vi.mock("@/lib/session", () => ({ getSession: vi.fn() }));

const feature = await loadFeature("src/features/random-sticker.feature");

describeFeature(feature, ({ Scenario, BeforeEachScenario, AfterEachScenario }) => {
  BeforeEachScenario(() => {
    vi.mocked(getRandomStickerAction).mockReset();
    vi.mocked(addToCollection).mockReset();
    vi.mocked(getSession).mockReset();
  });
  AfterEachScenario(() => {
    cleanup();
  });

  const openAbout = () => {
    render(<AboutPage />);
  };
  const sticker = (name: string, albumTitle = "Cody en el espacio") => ({
    id: name,
    number: 1,
    name,
    albumId: "cody-espacio",
    albumTitle,
  });
  const press = (_ctx: unknown, name: string) => {
    fireEvent.click(screen.getByRole("button", { name }));
  };
  const seeSticker = async (_ctx: unknown, name: string, href: string) => {
    expect(await screen.findByText(new RegExp(name))).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Cody en el espacio" })).toHaveAttribute("href", href);
  };

  Scenario("Mostrar una estampa aleatoria", ({ Given, When, Then, And }) => {
    Given(
      "la API devuelve la estampa aleatoria {string} del álbum {string}",
      (_ctx, name: string, albumTitle: string) => {
        vi.mocked(getRandomStickerAction).mockResolvedValue({ ok: true, sticker: sticker(name, albumTitle) });
      },
    );
    When("abro la página Acerca de", openAbout);
    And("pulso {string}", press);
    Then("veo la estampa {string} con enlace a {string}", seeSticker);
  });

  Scenario("Falla la estampa aleatoria", ({ Given, When, Then, And }) => {
    Given("la API falla al pedir una estampa aleatoria", () => {
      vi.mocked(getRandomStickerAction).mockResolvedValue({ ok: false, error: "No se pudo" });
    });
    When("abro la página Acerca de", openAbout);
    And("pulso {string}", press);
    Then("veo un mensaje de error", async () => {
      await waitFor(() => expect(screen.getByRole("alert")).toBeInTheDocument());
    });
    And("el botón {string} sigue disponible", async (_ctx, name: string) => {
      await waitFor(() => expect(screen.getByRole("button", { name })).toBeEnabled());
    });
  });

  Scenario("Repetir reemplaza la estampa mostrada", ({ Given, When, Then, And }) => {
    Given(
      "la API devuelve primero la estampa {string} y luego la estampa {string}",
      (_ctx, first: string, second: string) => {
        vi.mocked(getRandomStickerAction)
          .mockResolvedValueOnce({ ok: true, sticker: sticker(first) })
          .mockResolvedValueOnce({ ok: true, sticker: sticker(second) });
      },
    );
    When("abro la página Acerca de", openAbout);
    And("pulso {string}", press);
    And("pulso {string} otra vez", async (_ctx, name: string) => {
      await screen.findByText(/Cody astronauta/);
      await waitFor(() => expect(screen.getByRole("button", { name })).toBeEnabled());
      fireEvent.click(screen.getByRole("button", { name }));
    });
    Then("veo la estampa {string} con enlace a {string}", seeSticker);
    And("ya no veo la estampa {string}", (_ctx, name: string) => {
      expect(screen.queryByText(new RegExp(name))).not.toBeInTheDocument();
    });
  });

  Scenario("Sin efecto en la colección", ({ Given, When, Then, And }) => {
    Given("soy un usuario con sesión iniciada", () => {
      vi.mocked(getSession).mockResolvedValue("token-abc");
    });
    And(
      "la API devuelve la estampa aleatoria {string} del álbum {string}",
      (_ctx, name: string, albumTitle: string) => {
        vi.mocked(getRandomStickerAction).mockResolvedValue({ ok: true, sticker: sticker(name, albumTitle) });
      },
    );
    When("abro la página Acerca de", openAbout);
    And("pulso {string}", press);
    Then("mi colección sigue igual", async () => {
      await screen.findByText(/Cody astronauta/);
      expect(addToCollection).not.toHaveBeenCalled();
    });
  });
});
