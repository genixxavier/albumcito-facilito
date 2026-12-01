import { cleanup, render, screen } from "@testing-library/react";
import AboutPage, { metadata } from "@/app/about/page";

const redirect = vi.fn();
vi.mock("next/navigation", () => ({ redirect: (...a: unknown[]) => redirect(...a) }));
vi.mock("@/app/actions", () => ({ getRandomStickerAction: vi.fn() }));
vi.mock("@/lib/api", () => ({ addToCollection: vi.fn() }));

describe("AboutPage", () => {
  afterEach(() => cleanup());

  it("muestra título, botón de estampa aleatoria y no redirige", () => {
    render(<AboutPage />);
    expect(
      screen.getByRole("heading", { level: 1, name: "Acerca de Albumcito Facilito" }),
    ).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Estampa aleatoria" })).toBeInTheDocument();
    expect(redirect).not.toHaveBeenCalled();
  });

  it("define título y descripción de 150 a 160 caracteres", () => {
    expect(metadata.title).toBe("Acerca de | Albumcito Facilito");
    const description = String(metadata.description);
    expect(description.length).toBeGreaterThanOrEqual(150);
    expect(description.length).toBeLessThanOrEqual(160);
  });
});
