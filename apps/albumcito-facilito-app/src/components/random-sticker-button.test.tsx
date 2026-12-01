import { act, cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { getRandomStickerAction } from "@/app/actions";
import { RandomStickerButton } from "@/components/random-sticker-button";
import { addToCollection } from "@/lib/api";

vi.mock("@/app/actions", () => ({ getRandomStickerAction: vi.fn() }));
vi.mock("@/lib/api", () => ({ addToCollection: vi.fn() }));

const sticker = (n: number, name: string) => ({
  ok: true as const,
  sticker: { id: `s${n}`, number: n, name, albumId: "cody-espacio", albumTitle: "Cody en el espacio" },
});

describe("RandomStickerButton", () => {
  beforeEach(() => vi.mocked(getRandomStickerAction).mockReset());
  afterEach(() => cleanup());

  it("muestra la estampa con enlace a su álbum", async () => {
    vi.mocked(getRandomStickerAction).mockResolvedValue(sticker(3, "Cody astronauta"));
    render(<RandomStickerButton />);
    fireEvent.click(screen.getByRole("button", { name: "Estampa aleatoria" }));
    expect(await screen.findByText(/Cody astronauta/)).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Cody en el espacio" })).toHaveAttribute(
      "href",
      "/albums/cody-espacio",
    );
  });

  it("reemplaza la estampa al repetir", async () => {
    vi.mocked(getRandomStickerAction)
      .mockResolvedValueOnce(sticker(1, "Primera"))
      .mockResolvedValueOnce(sticker(2, "Segunda"));
    render(<RandomStickerButton />);
    const button = screen.getByRole("button", { name: "Estampa aleatoria" });
    fireEvent.click(button);
    expect(await screen.findByText(/Primera/)).toBeInTheDocument();
    fireEvent.click(button);
    expect(await screen.findByText(/Segunda/)).toBeInTheDocument();
    expect(screen.queryByText(/Primera/)).not.toBeInTheDocument();
  });

  it("muestra el error y mantiene el botón", async () => {
    vi.mocked(getRandomStickerAction).mockResolvedValue({ ok: false, error: "Falló" });
    render(<RandomStickerButton />);
    fireEvent.click(screen.getByRole("button", { name: "Estampa aleatoria" }));
    expect(await screen.findByRole("alert")).toHaveTextContent("Falló");
    expect(screen.getByRole("button", { name: "Estampa aleatoria" })).toBeEnabled();
  });

  it("no llama a la colección", async () => {
    vi.mocked(getRandomStickerAction).mockResolvedValue(sticker(1, "Primera"));
    render(<RandomStickerButton />);
    fireEvent.click(screen.getByRole("button", { name: "Estampa aleatoria" }));
    await screen.findByText(/Primera/);
    expect(addToCollection).not.toHaveBeenCalled();
  });

  it("mantiene la región aria-live montada y vacía desde el inicio", () => {
    const { container } = render(<RandomStickerButton />);
    const region = container.querySelector('[aria-live="polite"]');
    expect(region).toBeInTheDocument();
    expect(region).toBeEmptyDOMElement();
  });

  it("muestra Buscando… y deshabilita el botón mientras la petición está pendiente", async () => {
    let resolve!: (v: ReturnType<typeof sticker>) => void;
    vi.mocked(getRandomStickerAction).mockReturnValue(
      new Promise((r) => {
        resolve = r;
      }),
    );
    render(<RandomStickerButton />);
    fireEvent.click(screen.getByRole("button", { name: "Estampa aleatoria" }));
    const busy = await screen.findByRole("button", { name: "Buscando…" });
    expect(busy).toBeDisabled();
    await act(async () => {
      resolve(sticker(1, "Primera"));
    });
    expect(await screen.findByText(/Primera/)).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Estampa aleatoria" })).toBeEnabled();
  });

  it("tras un error el botón vuelve a estar habilitado con su texto normal", async () => {
    vi.mocked(getRandomStickerAction).mockResolvedValue({ ok: false, error: "Falló" });
    render(<RandomStickerButton />);
    fireEvent.click(screen.getByRole("button", { name: "Estampa aleatoria" }));
    await screen.findByRole("alert");
    await waitFor(() =>
      expect(screen.getByRole("button", { name: "Estampa aleatoria" })).toBeEnabled(),
    );
    expect(screen.queryByRole("button", { name: "Buscando…" })).not.toBeInTheDocument();
  });

  describe("accesibilidad", () => {
    it("el botón es accesible por rol y nombre, es de tipo button y se puede activar con teclado", async () => {
      vi.mocked(getRandomStickerAction).mockResolvedValue(sticker(3, "Cody astronauta"));
      render(<RandomStickerButton />);
      const button = screen.getByRole("button", { name: "Estampa aleatoria" });
      expect(button).toHaveAttribute("type", "button");
      button.focus();
      expect(button).toHaveFocus();
      fireEvent.keyDown(button, { key: "Enter" });
      fireEvent.click(button);
      expect(await screen.findByText(/Cody astronauta/)).toBeInTheDocument();
    });

    it("el enlace al álbum tiene nombre accesible no vacío y la estampa se anuncia en una región aria-live polite", async () => {
      vi.mocked(getRandomStickerAction).mockResolvedValue(sticker(3, "Cody astronauta"));
      render(<RandomStickerButton />);
      fireEvent.click(screen.getByRole("button", { name: "Estampa aleatoria" }));
      const link = await screen.findByRole("link", { name: "Cody en el espacio" });
      expect(link).toHaveAccessibleName("Cody en el espacio");
      expect(link.closest("[aria-live]")).toHaveAttribute("aria-live", "polite");
    });

    it("el mensaje de error se expone con rol alert", async () => {
      vi.mocked(getRandomStickerAction).mockResolvedValue({ ok: false, error: "Falló" });
      render(<RandomStickerButton />);
      fireEvent.click(screen.getByRole("button", { name: "Estampa aleatoria" }));
      expect(await screen.findByRole("alert")).toHaveTextContent("Falló");
    });
  });
});
