"use client";

import { useRef } from "react";

import Photo from "@/components/site/Photo";
import Reveal, { RevealImage } from "@/components/site/Reveal";
import { Container } from "@/components/site/ui";
import { clamp, useScrub, type Scrub } from "@/components/site/useScrub";

const statement = {
  before:
    "L’architecture n’est pas seulement une forme. C’est une manière de penser, de vivre et de ressentir l’espace\u00a0: trouver",
  mark: "l’équilibre entre fonctionnalité, esthétique et identité",
  after: "pour donner naissance à une architecture qui traverse le temps.",
};

const words = (text: string) => text.split(" ");

/* Les mots passent un à un de 12 % à 100 % d'opacité, puis le trait
   vient souligner l'idée centrale. */
const DIM = 0.12;
const WORD = 0.5; // durée d'apparition d'un mot
const STAGGER = 0.05; // décalage entre deux mots
const MARKER = 0.6; // durée du soulignement
const SMOOTHING = 0.15; // retard (s) de l'animation sur le défilement

/* =========================================================
   TEXTE QUI S'ALLUME AU DÉFILEMENT
========================================================== */

function statementReveal(section: HTMLElement): Scrub | null {
  const text = section.querySelector<HTMLElement>("[data-statement]");
  if (!text) return null;

  const wordEls = Array.from(text.querySelectorAll<HTMLElement>("[data-word]"));
  const marks = Array.from(text.querySelectorAll<HTMLElement>("[data-marker]"));
  // Le trait avance à vitesse constante : chaque mot en reçoit une
  // part proportionnelle à sa longueur.
  const lengths = marks.map((el) => el.textContent?.length ?? 1);
  const total = lengths.reduce((sum, length) => sum + length, 0);
  const markStart = STAGGER * (wordEls.length - 1) + WORD - 0.4;
  const duration = markStart + MARKER;

  return {
    // Du haut du texte à 90 % de l'écran jusqu'à son bas à 70 % : il finit
    // de s'allumer en restant entier à l'écran.
    target() {
      const rect = text.getBoundingClientRect();
      const viewport = window.innerHeight;
      return clamp((0.9 * viewport - rect.top) / (0.2 * viewport + rect.height)) * duration;
    },

    render(t) {
      wordEls.forEach((el, index) => {
        const p = clamp((t - STAGGER * index) / WORD);
        el.style.opacity = p < 1 ? String(DIM + (1 - DIM) * p) : "";
      });

      let start = markStart;
      marks.forEach((el, index) => {
        const share = (MARKER * lengths[index]) / total;
        const p = clamp((t - start) / share);
        if (p < 1) el.style.setProperty("--mark", `${p * 100}%`);
        else el.style.removeProperty("--mark");
        start += share;
      });
    },

    reset() {
      for (const el of wordEls) el.style.opacity = "";
      for (const el of marks) el.style.removeProperty("--mark");
    },
  };
}

export default function Philosophy() {
  const sectionRef = useRef<HTMLElement>(null);
  useScrub(sectionRef, "(prefers-reduced-motion: no-preference)", SMOOTHING, statementReveal);

  const marked = words(statement.mark);

  return (
    <section id="philosophy" ref={sectionRef} className="pt-28 sm:pt-36 lg:pt-40">
      <Container>
        <p
          data-statement
          className="display max-w-[88rem] text-[clamp(1.85rem,4.3vw,5.1rem)] leading-[1.12]!"
        >
          {words(statement.before).map((word, index) => (
            <span key={`avant-${index}`} data-word>
              {word}{" "}
            </span>
          ))}
          {marked.map((word, index) => (
            <span
              key={`cle-${index}`}
              data-word
              data-marker
              className="bg-[linear-gradient(var(--color-brand),var(--color-brand))] bg-no-repeat pb-[0.06em] [background-position:0_100%] [background-size:var(--mark,100%)_0.045em]"
            >
              {index < marked.length - 1 ? `${word} ` : word}
            </span>
          ))}{" "}
          {words(statement.after).map((word, index) => (
            <span key={`apres-${index}`} data-word>
              {word}{" "}
            </span>
          ))}
        </p>
      </Container>

      <RevealImage className="mt-20 h-[72svh] bg-plaster sm:mt-28 lg:h-[94svh]">
        <Photo
          src="/images/projets/f-e-appartement/3.webp"
          alt="Séjour du projet F-E Appartement — Gikora Architects"
          fill
          sizes="100vw"
          className="parallax object-cover object-[50%_55%]"
        />
      </RevealImage>

      <Container>
        <Reveal className="grid gap-x-10 gap-y-3 py-8 sm:py-10 lg:grid-cols-12">
          <blockquote className="lede max-w-2xl text-taupe lg:col-span-6">
            «&nbsp;Chaque ligne tracée doit avoir un sens. Chaque lumière doit
            raconter quelque chose. Chaque espace doit respirer.&nbsp;»
          </blockquote>
          <p className="text-[15px] lg:col-span-4 lg:col-start-9">
            F-E Appartement, le séjour
          </p>
        </Reveal>
      </Container>
    </section>
  );
}
