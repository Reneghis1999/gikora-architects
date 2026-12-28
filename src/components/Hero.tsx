"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";

import { ButtonLink, Container, TextLink } from "@/components/site/ui";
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

const SMOOTHING = 0.12; // retard (s) de l'animation sur le défilement

// Portrait : l'image est plus large (205vw), mais 1920 px suffisent sur un
// écran de téléphone, très dense. Au-delà, le poids double sans gain visible.
const SIZES = "(max-aspect-ratio: 4/5) 130vw, 100vw";

/* =========================================================
   LA NUIT TOMBE, AU DÉFILEMENT
   Le titre se couche derrière la villa, le ciel s'éteint, les
   lumières restent. On s'approche doucement de la façade.
========================================================== */

function nightfall(section: HTMLElement): Scrub | null {
  const stage = section.querySelector<HTMLElement>("[data-stage]");
  const title = section.querySelector<HTMLElement>("[data-title]");
  const intro = section.querySelector<HTMLElement>("[data-intro]");
  const closing = section.querySelector<HTMLElement>("[data-closing]");
  if (!stage || !title || !intro || !closing) return null;

  const show = (el: HTMLElement, amount: number, offset: number) => {
    el.style.opacity = String(amount);
    el.style.transform = amount < 1 ? `translateY(${offset * (1 - amount)}px)` : "";
    el.style.visibility = amount > 0.01 ? "visible" : "hidden";
  };

  return {
    target: () => pinnedProgress(section),

    render(p) {
      const sunset = clamp(p / 0.62);

      stage.style.setProperty("--night", easeInOut(clamp((p - 0.05) / 0.7)).toFixed(4));
      stage.style.setProperty("--closer", p.toFixed(4));

      title.style.transform = `translateY(${(sunset ** 1.6 * 58).toFixed(3)}svh)`;
      title.style.opacity = String(1 - clamp((p - 0.3) / 0.28));

      show(intro, 1 - clamp((p - 0.02) / 0.14), -24);
      show(closing, clamp((p - 0.56) / 0.2), 40);
    },

    reset() {
      for (const name of ["--night", "--closer"]) stage.style.removeProperty(name);
      for (const el of [title, intro, closing]) {
        el.style.opacity = "";
        el.style.transform = "";
        el.style.visibility = "";
      }
    },
  };
}

/** Le titre et la villa glissent en sens inverse : la profondeur se sent (souris). */
function followPointer(event: React.PointerEvent<HTMLElement>) {
  if (event.pointerType !== "mouse") return;
  const stage = event.currentTarget;
  stage.style.setProperty("--mx", (event.clientX / stage.clientWidth - 0.5).toFixed(3));
  stage.style.setProperty("--my", (event.clientY / stage.clientHeight - 0.5).toFixed(3));
}

function Title({ as: Tag, rising = false }: { as: "h1" | "p"; rising?: boolean }) {
  return (
    <Tag className={cn("display", styles.title)}>
      <span className={cn(rising && styles.rise)} style={{ "--i": 0 } as React.CSSProperties}>
        <span>
          Au-delà <br className={styles.break} />
          de bâtir,
        </span>
      </span>{" "}
      <span className={cn(rising && styles.rise)} style={{ "--i": 1 } as React.CSSProperties}>
        <span>nous créons.</span>
      </span>
    </Tag>
  );
}

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const lightsRef = useRef<HTMLDivElement>(null);
  useScrub(sectionRef, STORY_QUERY, SMOOTHING, nightfall);

  /* La navbar passe en blanc quand le soir atteint le haut de l'écran */
  useEffect(() => {
    const root = document.documentElement;
    let timer: ReturnType<typeof setTimeout>;

    const schedule = () => {
      const animation = lightsRef.current?.getAnimations()[0];
      const wait = animation
        ? Number(animation.effect?.getTiming().delay) - Number(animation.currentTime)
        : 0;
      timer = setTimeout(() => (root.dataset.nav = "light"), Math.max(0, wait - 150));
    };

    // L'ouverture est en pause tant que le loader est là
    if (root.classList.contains("loader-on")) {
      document.addEventListener("loader-out", schedule, { once: true });
    } else {
      schedule();
    }

    return () => {
      document.removeEventListener("loader-out", schedule);
      clearTimeout(timer);
      delete root.dataset.nav;
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      data-hero
      data-hide-whatsapp
      className="relative story:h-[200svh]"
    >
      <div
        data-stage
        onPointerMove={followPointer}
        className={cn(styles.stage, "sticky top-0 h-svh min-h-[22rem] overflow-clip story:min-h-0")}
      >
        {/* 1. LA FEUILLE — le titre à l'encre, la villa au trait */}

        <div aria-hidden="true" className={styles.sheet}>
          <Container className={styles.titleBox}>
            <Title as="p" rising />
          </Container>
          <div className={cn(styles.picture, styles.sketch)}>
            <Image
              src="/images/accueil/hero/esquisse.webp"
              alt=""
              fill
              preload
              sizes={SIZES}
              className="object-cover"
            />
          </div>
        </div>

        {/* 2. LE SOIR — ciel, titre, villa, nuit, lumières : du fond vers l'avant */}

        <div className={styles.evening}>
          <div className={styles.sky} />

          <div data-title className={styles.behind}>
            <Container className={styles.titleBox}>
              <Title as="h1" />
            </Container>
          </div>

          <div className={styles.ground} />
          <div className={styles.picture}>
            <Image
              src="/images/accueil/hero/villa-soir.webp"
              alt="Villa KPL à la tombée du jour, résidence familiale contemporaine conçue par Gikora Architects"
              fill
              preload
              sizes={SIZES}
              className="object-cover"
            />
          </div>
          <div className={styles.night} />
          <div ref={lightsRef} className={cn(styles.picture, styles.lights)}>
            <Image
              src="/images/accueil/hero/villa-lumieres.webp"
              alt=""
              fill
              loading="eager"
              sizes={SIZES}
              className="object-cover"
            />
          </div>
          <div className={styles.scrim} />
        </div>

        {/* 3. LE TRAIT — il monte du sol et construit la villa */}

        <div aria-hidden="true" className={styles.line} />

        {/* 4. TEXTES ET ACTIONS */}

        <Container className="absolute inset-0">
          <div data-intro className={styles.intro}>
            <p
              className={cn(
                styles.appear,
                "max-w-[24em] text-balance text-base leading-[1.5] max-[359px]:text-[15px] sm:text-[1.0625rem] text-white/90 short:max-w-[30em] short:text-[15px] lg:text-[clamp(1.05rem,1.2vw,1.3rem)]"
              )}
            >
              Cabinet d’architecture et de construction à Lomé. De la première
              esquisse à la remise des clés.
            </p>
          </div>

          <div data-closing className={cn(styles.closing, "invisible opacity-0")}>
            <p className="display text-[clamp(2.35rem,11.4vw,4.5rem)] text-white lg:text-[min(5.9vw,10.8svh)]">
              Vos projets, <br />
              conçus <br className={styles.break} />
              pour durer.
            </p>
            <TextLink href="/projects/villa-kpl" className="mt-5 text-white lg:mt-8">
              Découvrir la Villa KPL
            </TextLink>
          </div>

          <div className={cn(styles.appear, styles.actions)}>
            <ButtonLink href="/contact" variant="light">
              Démarrer un projet
            </ButtonLink>
            <ButtonLink href="/projects" variant="outline-light" className="bg-deep/45">
              Voir nos réalisations
            </ButtonLink>
          </div>
        </Container>
      </div>
    </section>
  );
}
