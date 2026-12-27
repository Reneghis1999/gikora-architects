"use client";

import { useRef } from "react";

import FloorPlan from "@/components/site/FloorPlan";
import { Container, TextLink } from "@/components/site/ui";
import {
  clamp,
  pinnedProgress,
  STORY_QUERY,
  useScrub,
  type Scrub,
} from "@/components/site/useScrub";

const steps = [
  { label: "Premier échange", text: "Vos envies, votre terrain, votre budget." },
  { label: "Esquisse", text: "Les usages prennent place, à main levée." },
  { label: "Plans", text: "Murs, ouvertures, circulations : tout est précisé." },
  { label: "Rendus 3D", text: "Vous voyez votre projet avant de construire." },
  { label: "Permis de construire", text: "Nous constituons le dossier et suivons les démarches." },
  { label: "Suivi de chantier", text: "Les murs montent, vous recevez des rapports réguliers." },
  { label: "Contrôle qualité", text: "Chaque ouvrage est vérifié avant la livraison." },
  { label: "Remise des clés", text: "La maison s’éclaire. Elle est à vous." },
];

const SMOOTHING = 0.18; // retard (s) de l'animation sur le défilement

/* =========================================================
   PLAN DESSINÉ AU DÉFILEMENT
   La section est épinglée : chaque étape trace sa couche du
   plan, pendant que son texte s'ouvre dans la liste.
========================================================== */

function drawing(section: HTMLElement): Scrub | null {
  const groups = Array.from(section.querySelectorAll<SVGGElement>("[data-s]"));
  const draft = section.querySelector<SVGGElement>("[data-draft]");
  const items = Array.from(section.querySelectorAll<HTMLElement>("[data-step]"));
  if (!draft || !items.length) return null;

  const layer = (t: number, step: number) => clamp((t - (step - 1)) / 0.85);

  return {
    // La dernière étape reste affichée un instant avant de repartir
    target: () => pinnedProgress(section) * (steps.length + 0.5),

    render(t) {
      for (const group of groups) {
        group.style.setProperty("--d", layer(t, Number(group.dataset.s)).toFixed(3));
      }
      draft.style.opacity = String(1 - clamp((t - 2.1) / 0.6));

      const current = Math.min(steps.length - 1, Math.floor(t));
      items.forEach((item, index) => {
        item.style.setProperty("--d", layer(t, index + 1).toFixed(3));
        if (index === current) item.setAttribute("aria-current", "step");
        else item.removeAttribute("aria-current");
      });
    },

    reset() {
      for (const el of [...groups, ...items]) el.style.removeProperty("--d");
      draft.style.opacity = "0";
      for (const item of items) item.removeAttribute("aria-current");
    },
  };
}

export default function Process() {
  const sectionRef = useRef<HTMLElement>(null);
  useScrub(sectionRef, STORY_QUERY, SMOOTHING, drawing);

  return (
    <section
      ref={sectionRef}
      id="methode"
      className="grid-paper relative border-y border-line py-24 story:py-0 story:h-[430svh]"
    >
      <div className="story:sticky story:top-0 story:h-svh story:overflow-clip">
        <Container className="story:h-full">
          <div className="grid gap-x-10 gap-y-6 story:h-full max-lg:story:grid-rows-[auto_minmax(0,1fr)_auto] max-lg:story:pb-8 max-lg:story:pt-9 lg:grid-cols-12 lg:items-center">
            <h2 className="display text-[clamp(1.85rem,3.5vw,4rem)] text-balance lg:col-span-5 lg:self-end lg:pb-3">
              Du premier échange à la remise des clés.
            </h2>

            <FloorPlan className="mx-auto h-full w-full max-lg:min-h-0 max-lg:max-h-[56svh] lg:col-span-7 lg:col-start-6 lg:row-span-2 lg:row-start-1 lg:h-[min(84svh,46vw)]" />

            {/* Mobile : une étape à la fois. Ordinateur : la liste complète. */}
            <div className="lg:col-span-4 lg:self-start">
              <ol className="max-lg:story:relative max-lg:story:h-[6.75rem]">
                {steps.map((step, index) => (
                  <li
                    key={step.label}
                    data-step
                    className="group relative border-t border-ink/15 max-lg:story:absolute max-lg:story:inset-x-0 max-lg:story:top-0 max-lg:story:opacity-0 max-lg:story:transition-opacity max-lg:story:duration-300 max-lg:story:aria-[current=step]:opacity-100"
                  >
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-0 -top-px h-px origin-left bg-brand [transform:scaleX(var(--d,1))]"
                    />
                    <div className="py-[clamp(0.4rem,1.05svh,0.75rem)] max-lg:story:pt-4">
                      <p className="flex items-baseline justify-between gap-4 text-[clamp(1rem,2svh,1.2rem)] font-medium transition-colors duration-500 max-lg:text-[1.35rem] story:lg:text-ink/60 story:lg:group-aria-[current=step]:text-ink">
                        {step.label}
                        <span className="text-[13px] font-normal tabular-nums text-taupe lg:hidden">
                          {index + 1} / {steps.length}
                        </span>
                      </p>
                      <div className="grid grid-rows-[1fr] transition-[grid-template-rows,opacity] duration-600 ease-settle story:lg:grid-rows-[0fr] story:lg:opacity-0 story:lg:group-aria-[current=step]:grid-rows-[1fr] story:lg:group-aria-[current=step]:opacity-100">
                        <p className="overflow-hidden text-[15px] leading-6 text-taupe max-lg:story:pr-20">
                          {step.text}
                        </p>
                      </div>
                    </div>
                  </li>
                ))}
              </ol>
              <TextLink href="/contact" className="mt-5 hidden lg:inline-flex">
                Planifier un premier échange
              </TextLink>
            </div>
          </div>
        </Container>
      </div>
    </section>
  );
}
