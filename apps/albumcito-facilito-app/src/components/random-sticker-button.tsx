"use client";

import Link from "next/link";
import { useState, useTransition } from "react";
import { getRandomStickerAction } from "@/app/actions";
import type { RandomSticker } from "@/lib/api";

/** Muestra una estampa aleatoria del catálogo; no modifica la colección. */
export function RandomStickerButton() {
  const [sticker, setSticker] = useState<RandomSticker | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [pending, startTransition] = useTransition();

  function pick() {
    startTransition(async () => {
      const result = await getRandomStickerAction();
      if (result.ok) {
        setSticker(result.sticker);
        setError(null);
      } else {
        setError(result.error);
      }
    });
  }

  return (
    <div className="mt-4">
      <button
        type="button"
        onClick={pick}
        disabled={pending}
        className="rounded-lg bg-indigo-600 px-4 py-2 font-medium text-white transition hover:bg-indigo-700 disabled:opacity-60"
      >
        {pending ? "Buscando…" : "Estampa aleatoria"}
      </button>
      {error && (
        <p role="alert" className="mt-3 text-sm text-red-600">
          {error}
        </p>
      )}
      <div aria-live="polite">
        {sticker && (
          <div className="mt-4 rounded-xl border border-gray-200 p-4">
            <p className="font-semibold">
              #{sticker.number} {sticker.name}
            </p>
            <Link
              href={`/albums/${sticker.albumId}`}
              className="mt-1 block text-sm text-indigo-600 underline"
            >
              {sticker.albumTitle}
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
