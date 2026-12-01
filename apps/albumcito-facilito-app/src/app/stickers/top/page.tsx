import type { Metadata } from "next";
import Link from "next/link";
import { getAlbums, getTopStickers, type TopSticker } from "@/lib/api";

export const metadata: Metadata = {
  title: "Estampas más populares | Albumcito Facilito",
  description:
    "Descubre las estampas de Cody que más coleccionan los usuarios de Albumcito Facilito y elige cuántas ver en el ranking: 5, 10 o 20.",
};

const LIMITS = [5, 10, 20] as const;
const DEFAULT_LIMIT = 5;

function parseLimit(value: string | string[] | undefined): number {
  const n = Number(Array.isArray(value) ? value[0] : value);
  return (LIMITS as readonly number[]).includes(n) ? n : DEFAULT_LIMIT;
}

const PODIUM = [
  "from-yellow-300 to-orange-400 border-yellow-500",
  "from-slate-200 to-sky-300 border-sky-400",
  "from-orange-200 to-pink-300 border-pink-400",
];

const REST = ["border-indigo-300", "border-pink-300", "border-emerald-300", "border-amber-300"];

function StickerCard({
  sticker,
  position,
  albumTitle,
}: {
  sticker: TopSticker;
  position: number;
  albumTitle?: string;
}) {
  const featured = position <= 3;
  const style = featured
    ? `bg-gradient-to-br ${PODIUM[position - 1]} border-2 p-6 shadow-lg`
    : `bg-white border-2 ${REST[position % REST.length]} p-4`;
  return (
    <li className={`rounded-2xl transition hover:-translate-y-1 hover:shadow-xl ${style}`}>
      <Link href={`/albums/${sticker.albumId}`} className="block">
        <span
          className={`inline-block rounded-full bg-white/80 px-3 py-1 font-extrabold text-indigo-700 ${
            featured ? "text-2xl" : "text-base"
          }`}
        >
          #{position}
        </span>
        <span className={`mt-3 block font-bold ${featured ? "text-2xl" : "text-lg"}`}>
          {sticker.name}
        </span>
        <span className="mt-1 block text-sm text-gray-700">Estampa nº {sticker.number}</span>
        <span className="mt-1 block text-sm text-gray-700">
          {albumTitle ? `Álbum: ${albumTitle}` : "Ver álbum"}
        </span>
        <span className="mt-3 block text-sm font-semibold text-indigo-700">
          {sticker.collectorCount}{" "}
          {sticker.collectorCount === 1 ? "coleccionista la tiene" : "coleccionistas la tienen"}
        </span>
      </Link>
    </li>
  );
}

export default async function TopStickersPage({
  searchParams,
}: {
  searchParams: Promise<{ limit?: string | string[] }>;
}) {
  const limit = parseLimit((await searchParams).limit);

  let stickers: TopSticker[] | null = null;
  const albumTitles = new Map<string, string>();
  try {
    const [top, albums] = await Promise.all([
      getTopStickers(limit),
      // Los títulos son un extra: si fallan, se muestra solo lo disponible.
      getAlbums().catch(() => []),
    ]);
    stickers = top;
    for (const album of albums) albumTitles.set(album.id, album.title);
  } catch {
    stickers = null;
  }

  return (
    <main className="mx-auto max-w-5xl px-4 py-10 sm:px-6">
      <header className="rounded-3xl bg-gradient-to-r from-indigo-500 via-pink-500 to-amber-400 p-6 text-white shadow-lg sm:p-10">
        <h1 className="text-3xl font-extrabold sm:text-4xl">Estampas más populares</h1>
        <p className="mt-2 text-white/90">
          Las estampas de Cody que más coleccionistas tienen en Albumcito Facilito.
        </p>
      </header>

      <nav aria-label="Cantidad de estampas" className="mt-6 flex flex-wrap items-center gap-2">
        <span className="text-sm font-medium text-gray-700">Mostrar:</span>
        {LIMITS.map((n) => (
          <Link
            key={n}
            href={`/stickers/top?limit=${n}`}
            aria-current={n === limit ? "page" : undefined}
            className={`rounded-full border-2 px-4 py-1 text-sm font-semibold transition ${
              n === limit
                ? "border-indigo-600 bg-indigo-600 text-white"
                : "border-indigo-300 text-indigo-700 hover:bg-indigo-50"
            }`}
          >
            Top {n}
          </Link>
        ))}
      </nav>

      {stickers === null ? (
        <p role="alert" className="mt-8 rounded-xl border-2 border-red-300 bg-red-50 p-4 text-red-800">
          No pudimos cargar el ranking de estampas. Inténtalo de nuevo más tarde.
        </p>
      ) : stickers.length === 0 ? (
        <p role="status" className="mt-8 rounded-xl border-2 border-dashed border-indigo-300 p-6 text-center text-gray-700">
          Aún no hay estampas populares. ¡Sé el primero en añadir una a tu colección!
        </p>
      ) : (
        <ol aria-label="Estampas más populares" className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {stickers.map((sticker, i) => (
            <StickerCard
              key={sticker.id}
              sticker={sticker}
              position={i + 1}
              albumTitle={albumTitles.get(sticker.albumId)}
            />
          ))}
        </ol>
      )}

      <p className="mt-8 text-sm">
        <Link href="/" className="text-indigo-600 underline">
          Volver al inicio
        </Link>
      </p>
    </main>
  );
}
