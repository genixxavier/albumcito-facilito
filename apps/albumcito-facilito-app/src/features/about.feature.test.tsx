import { describeFeature, loadFeature } from "@amiceli/vitest-cucumber";
import { cleanup, render, screen } from "@testing-library/react";
import AboutPage from "@/app/about/page";
import { getSession } from "@/lib/session";

const redirect = vi.fn();
vi.mock("next/navigation", () => ({ redirect: (...a: unknown[]) => redirect(...a) }));
vi.mock("@/app/actions", () => ({ getRandomStickerAction: vi.fn(), toggleLikeAction: vi.fn() }));
vi.mock("@/lib/session", () => ({ getSession: vi.fn() }));

const feature = await loadFeature("src/features/about.feature");

describeFeature(feature, ({ ScenarioOutline, BeforeEachScenario, AfterEachScenario }) => {
  BeforeEachScenario(() => {
    redirect.mockReset();
    vi.mocked(getSession).mockReset();
  });
  AfterEachScenario(() => {
    cleanup();
  });

  ScenarioOutline("Abrir Acerca de sin importar la sesión", ({ Given, When, Then, And }, variables) => {
    Given("soy <perfil>", () => {
      if (variables.perfil.includes("con sesión")) {
        vi.mocked(getSession).mockResolvedValue("token-abc");
      }
    });
    When("abro la página Acerca de", () => {
      render(<AboutPage />);
    });
    Then("veo el encabezado {string}", (_ctx, title: string) => {
      expect(screen.getByRole("heading", { level: 1, name: title })).toBeInTheDocument();
    });
    And("veo el botón {string}", (_ctx, name: string) => {
      expect(screen.getByRole("button", { name })).toBeInTheDocument();
    });
    And("no fui redirigido", () => {
      expect(redirect).not.toHaveBeenCalled();
    });
  });
});
