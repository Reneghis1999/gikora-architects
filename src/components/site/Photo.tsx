import Image, { type ImageProps } from "next/image";

import previews from "@/lib/apercus.json";

/**
 * Photo du site : un aperçu flou occupe le cadre jusqu'à ce que l'image
 * soit chargée. Aperçus produits par `npm run apercus`.
 */
export default function Photo({
  src,
  alt,
  ...props
}: Omit<ImageProps, "src" | "placeholder" | "blurDataURL"> & { src: string }) {
  const preview = (previews as Record<string, string>)[src];

  return (
    <Image
      src={src}
      alt={alt}
      {...(preview && {
        placeholder: "blur" as const,
        blurDataURL: `data:image/webp;base64,${preview}`,
      })}
      {...props}
    />
  );
}
