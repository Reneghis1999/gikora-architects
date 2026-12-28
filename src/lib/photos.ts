"use client";

/** Adresse d'une photo préparée par `scripts/photos.mjs`, à la largeur voulue. */
export default function photoLoader({ src, width }: { src: string; width: number }) {
  return encodeURI(`/photos/${width}${src.replace(/\.\w+$/, "")}.webp`);
}
