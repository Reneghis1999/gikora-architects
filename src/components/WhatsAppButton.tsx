"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { FaWhatsapp } from "react-icons/fa";

import { cn } from "@/lib/utils";
import { whatsappUrl } from "@/lib/site";

/**
 * Raccourci WhatsApp. Il s'efface en haut de page et devant les sections
 * marquées `data-hide-whatsapp`, qui proposent déjà un moyen de contact.
 */
export default function WhatsAppButton() {
  const pathname = usePathname();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const covering = new Set<Element>();
    const update = () =>
      setVisible(covering.size === 0 && window.scrollY > window.innerHeight * 0.6);

    // Seule la bande basse de l'écran, où se trouve le bouton, est observée
    const observer = new IntersectionObserver(
      (entries) => {
        for (const { target, isIntersecting } of entries) {
          if (isIntersecting) covering.add(target);
          else covering.delete(target);
        }
        update();
      },
      { rootMargin: "-86% 0px 0px 0px" }
    );
    document.querySelectorAll("[data-hide-whatsapp]").forEach((el) => observer.observe(el));

    window.addEventListener("scroll", update, { passive: true });
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", update);
    };
  }, [pathname]);

  return (
    <a
      href={whatsappUrl()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Écrire à Gikora Architects sur WhatsApp"
      className={cn(
        "fixed bottom-5 right-5 z-[9000] flex size-13 items-center justify-center bg-ink text-white ring-1 ring-white/20 transition-[opacity,translate,background-color,visibility] duration-500 ease-settle hover:bg-brand sm:bottom-7 sm:right-7",
        visible ? "visible opacity-100" : "invisible translate-y-4 opacity-0"
      )}
    >
      <FaWhatsapp size={22} />
    </a>
  );
}
