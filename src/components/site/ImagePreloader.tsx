"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

/**
 * Charge les photos deux écrans à l'avance. Le chargement différé des
 * navigateurs démarre plus tard (parfois au dernier moment sur Safari) et
 * ignore les images d'une galerie horizontale : `data-gallery` regroupe
 * celles qui doivent être prêtes ensemble.
 */
export default function ImagePreloader() {
  const pathname = usePathname();

  useEffect(() => {
    const groups = new Map<Element, HTMLImageElement[]>();
    for (const image of document.querySelectorAll<HTMLImageElement>('img[loading="lazy"]')) {
      if (image.closest("[data-on-hover]")) continue;
      const target = image.closest("[data-gallery]") ?? image;
      groups.set(target, [...(groups.get(target) ?? []), image]);
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const { isIntersecting, target } of entries) {
          if (!isIntersecting) continue;
          observer.unobserve(target);
          for (const image of groups.get(target) ?? []) {
            // Une image absente de cette taille d'écran n'est pas téléchargée
            if (image.offsetParent) image.loading = "eager";
          }
        }
      },
      { rootMargin: "200% 0px" }
    );
    for (const target of groups.keys()) observer.observe(target);

    return () => observer.disconnect();
  }, [pathname]);

  return null;
}
