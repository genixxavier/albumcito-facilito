import type { Metadata } from "next";
import Link from "next/link";
import { RandomStickerButton } from "@/components/random-sticker-button";

export const metadata: Metadata = {
  title: "Acerca de | Albumcito Facilito",
  description:
    "Conoce Albumcito Facilito: colecciona los álbumes de Cody, lleva el control de tus estampas y descubre una estampa al azar para empezar tu colección hoy.",
};

export default function AboutPage() {
  return (
    <main className="mx-auto max-w-2xl px-6 py-12">
      <h1 className="text-3xl font-bold">Acerca de Albumcito Facilito</h1>
      <p className="mt-4 text-gray-700">
        Albumcito Facilito te permite coleccionar los álbumes de Cody y llevar el control de qué
        estampas ya tienes y cuáles te faltan.
      </p>
      <h2 className="mt-8 text-xl font-semibold">¿Quieres descubrir una estampa?</h2>
      <RandomStickerButton />
      <p className="mt-8 text-sm">
        <Link href="/" className="text-indigo-600 underline">
          Volver al inicio
        </Link>
      </p>
    </main>
  );
}
