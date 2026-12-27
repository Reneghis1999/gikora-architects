"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";

import { ArrowSlide, ButtonLink, Container } from "@/components/site/ui";
import {
  clamp,
  easeInOut,
  pinnedProgress,
  STORY_QUERY,
  useScrub,
  type Scrub,
} from "@/components/site/useScrub";
import { cn } from "@/lib/utils";

import styles from "./Hero.module.css";

const layers = [
  {
    key: "render",
    src: "/images/accueil/hero/rendu.webp",
    alt: "Villa KPL, résidence familiale contemporaine conçue par Gikora Architects",
  },
  { key: "model", src: "/images/accueil/hero/maquette.webp", alt: "" },
  { key: "sketch", src: "/images/accueil/hero/esquisse.webp", alt: "" },
] as const;

const SMOOTHING = 0.12; // retard (s) de l'animation sur le défilement

/* =========================================================
   BALAYAGE AU DÉFILEMENT
   Les deux traits glissent vers la gauche : l'esquisse devient
   maquette, puis bâtiment. L'image s'élargit en même temps
   jusqu'à remplir l'écran, et le second titre prend le relais.
========================================================== */

function sweep(section: HTMLElement): Scrub | null {
  const stage = section.querySelector<HTMLElement>("[data-stage]");
  const picture = section.querySelector<HTMLElement>("[data-picture]");
  const opening = section.querySelector<HTMLElement>("[data-opening]");
  const closing = section.querySelector<HTMLElement>("[data-closing]");
  const caption = section.querySelector<HTMLElement>("[data-caption]");
  if (!stage || !picture || !opening || !closing || !caption) return null;

  let cover = 1; // agrandissement qui amène l'image au bord gauche

  const show = (el: HTMLElement, amount: number, offset: number) => {
    el.style.opacity = String(amount);
    el.style.transform = amount < 1 ? `translateY(${offset * (1 - amount)}px)` : "";
    el.style.visibility = amount > 0.01 ? "visible" : "hidden";
  };

  return {
    measure() {
      cover = Math.max(1, stage.clientWidth / picture.offsetWidth);
    },

    target: () => pinnedProgress(section),

    render(p) {
      const a = easeInOut(clamp(p / 0.56));
      const b = easeInOut(clamp((p - 0.05) / 0.62));

      stage.style.setProperty("--a", a.toFixed(4));
      stage.style.setProperty("--b", b.toFixed(4));
      stage.style.setProperty(
        "--scale",
        (1 + (cover - 1) * a + 0.05 * clamp((p - 0.4) / 0.6)).toFixed(4)
      );

      show(opening, 1 - clamp((p - 0.06) / 0.2), -48);
      show(closing, clamp((p - 0.56) / 0.18), 48);
      show(caption, clamp((p - 0.66) / 0.14), 24);
    },

    reset() {
      for (const name of ["--a", "--b", "--scale"]) stage.style.removeProperty(name);
      for (const el of [opening, closing, caption]) {
        el.style.opacity = "";
        el.style.transform = "";
        el.style.visibility = "";
      }
    },
  };
}

/** Les traits suivent légèrement le pointeur (souris uniquement). */
function followPointer(event: React.PointerEvent<HTMLElement>) {
  if (event.pointerType !== "mouse") return;
  const stage = event.currentTarget;
  const offset = (event.clientX / stage.clientWidth - 0.5) * 56;
  stage.style.setProperty("--m", `${offset.toFixed(1)}px`);
}

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  useScrub(sectionRef, STORY_QUERY, SMOOTHING, sweep);

  return (
    <section ref={sectionRef} data-hide-whatsapp className="relative story:h-[235svh]">
      <div
        data-stage
        onPointerMove={followPointer}
        className={cn(
          styles.stage,
          "sticky top-0 h-svh min-h-[34rem] overflow-clip bg-plaster short:min-h-[22rem] story:min-h-0"
        )}
      >
        {layers.map(({ key, src, alt }) => (
          <div key={key} className={cn(styles.layer, styles[key])}>
            <div className={styles.picture} data-picture={key === "render" ? "" : undefined}>
              <Image
                src={src}
                alt={alt}
                fill
                preload={key !== "model"}
                loading={key === "model" ? "eager" : undefined}
                // Portrait : 1920 px suffisent, même sur un écran très dense.
                // vh et non svh, mal évalué au préchargement (double téléchargement)
                sizes="(max-aspect-ratio: 4/5) 72vh, 112vw"
                className="object-cover"
              />
            </div>
          </div>
        ))}

        {/* TRAITS ET LÉGENDES */}

        <div aria-hidden="true">
          <div className={cn(styles.line, styles.lineA)}>
            <span className={cn(styles.label, "right-full mr-3")}>Esquisse</span>
            <span className={cn(styles.label, "left-3")}>Maquette</span>
          </div>
          <div className={cn(styles.line, styles.lineB)}>
            <span className={cn(styles.label, "left-3")}>Rendu</span>
          </div>
        </div>

        {/* TITRES */}

        <Container className="relative h-full">
          <div data-opening className="pt-[calc(68px+3.25rem)] lg:pt-[calc(76px+min(8svh,5rem))] short:pt-[calc(68px+2rem)]">
            <h1 className="display display-xl max-[480px]:text-[12.4vw] short:text-[clamp(1.9rem,10.5svh,3rem)]">
              <span className={styles.rise} style={{ "--i": 0 } as React.CSSProperties}>
                <span>
                  Au-delà <br className="sm:hidden" />
                  de bâtir,
                </span>
              </span>{" "}
              <span className={styles.rise} style={{ "--i": 1 } as React.CSSProperties}>
                <span>nous créons.</span>
              </span>
            </h1>
            <p
              className={cn(
                styles.appear,
                "mt-5 max-w-[21rem] text-pretty text-[1.0625rem] leading-[1.5] text-ink/80 sm:max-w-[25em] lg:mt-7 lg:text-[clamp(1.05rem,1.2vw,1.25rem)] short:mt-3 short:text-base"
              )}
            >
              Cabinet d’architecture et de construction à Lomé. De la première
              esquisse à la remise des clés.
            </p>
          </div>

          {/* Sur grand écran, une seule ligne : elle reste dans le ciel */}
          <p
            data-closing
            className="display pointer-events-none invisible absolute left-[clamp(1.25rem,5vw,6rem)] top-[calc(68px+3.25rem)] text-[clamp(2.7rem,12.4vw,5rem)] opacity-0 lg:top-[max(1.75rem,7svh)] lg:whitespace-nowrap lg:text-[min(5.9vw,13svh,7rem)]"
          >
            Vos projets, <br className="lg:hidden" />
            conçus <br className="md:hidden" />
            pour durer.
          </p>

          <div
            className={cn(
              styles.appear,
              "absolute inset-x-[clamp(1.25rem,5vw,6rem)] bottom-5 flex flex-col gap-2.5 sm:right-auto sm:flex-row sm:gap-3 lg:bottom-[max(2rem,5svh)]"
            )}
          >
            <ButtonLink href="/contact">Démarrer un projet</ButtonLink>
            <ButtonLink href="/projects" variant="secondary">
              Voir nos réalisations
            </ButtonLink>
          </div>

          <Link
            href="/projects/villa-kpl"
            data-caption
            className="group/button invisible absolute bottom-[max(2rem,5svh)] right-[clamp(1.25rem,5vw,6rem)] hidden items-center gap-8 bg-paper px-6 py-4 opacity-0 lg:flex"
          >
            <span>
              <span className="block font-medium">Villa KPL</span>
              <span className="block text-[14px] text-taupe">Résidence familiale</span>
            </span>
            <ArrowSlide />
          </Link>
        </Container>
      </div>
    </section>
  );
}
