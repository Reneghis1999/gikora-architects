"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";

import ProjectImage from "@/components/site/ProjectImage";
import WordReveal from "@/components/site/WordReveal";
import { ArrowSlide, TextLink } from "@/components/site/ui";
import {
  clamp,
  pinnedProgress,
  RAIL_QUERY,
  useScrub,
  type Scrub,
} from "@/components/site/useScrub";
import { featuredProjects, projectHref, projects } from "@/lib/projects";
import { cn } from "@/lib/utils";

/* Accrochage de la galerie : largeur de chaque planche (vw), grandes et
   petites alternées. La hauteur de la section en découle, pour garder
   un défilement d'environ 1 pour 1. */
const PLATES = [58, 38, 44, 36, 58, 40];
const INTRO = 38;
const OUTRO = 34;
const GAP = 5;
const MARGIN = 5;
const TRAVEL =
  PLATES.reduce((sum, width) => sum + width, 0) +
  INTRO +
  OUTRO +
  GAP * (PLATES.length + 1) +
  MARGIN * 2 -
  100;

const SMOOTHING = 0.16; // retard (s) de la piste sur le défilement

/* =========================================================
   GALERIE HORIZONTALE
   La section est épinglée : le défilement fait glisser les
   planches vers la gauche. Dans chaque cadre, l'image se
   déplace un peu moins vite que lui.
========================================================== */

function gallery(section: HTMLElement): Scrub | null {
  const track = section.querySelector<HTMLElement>("[data-track]");
  const bar = section.querySelector<HTMLElement>("[data-bar]");
  if (!track || !bar) return null;

  const tabs = Array.from(section.querySelectorAll<HTMLElement>("[data-tab]"));
  const plates = Array.from(track.querySelectorAll<HTMLElement>("[data-plate]")).map(
    (plate) => ({
      plate,
      image: plate.querySelector<HTMLElement>("[data-frame] > *")!,
      left: 0,
      width: 0,
    })
  );

  let viewport = 0;
  let distance = 0;

  return {
    measure() {
      track.style.transform = "";
      const origin = section.getBoundingClientRect().left;
      viewport = section.clientWidth;
      distance = Math.max(0, track.scrollWidth - viewport);

      plates.forEach((item, index) => {
        const rect = item.plate.getBoundingClientRect();
        item.left = rect.left - origin;
        item.width = rect.width;
        // Avancement qui centre ce projet : lu au clic et au clavier.
        const centered = distance
          ? clamp((item.left + item.width / 2 - viewport / 2) / distance)
          : 0;
        item.plate.dataset.progress = String(centered);
        if (tabs[index]) tabs[index].dataset.progress = String(centered);
      });
    },

    target: () => pinnedProgress(section),

    render(progress) {
      const x = -progress * distance;
      track.style.transform = `translate3d(${x}px, 0, 0)`;
      bar.style.transform = `scaleX(${progress})`;

      let nearest = 0;
      let best = Infinity;
      plates.forEach((item, index) => {
        const center = item.left + x + item.width / 2 - viewport / 2;
        if (Math.abs(center) < best) {
          best = Math.abs(center);
          nearest = index;
        }
        const shift = Math.max(-1, Math.min(1, center / viewport));
        item.image.style.transform = `translate3d(${(-shift * 6).toFixed(3)}%, 0, 0) scale(1.12)`;
      });

      tabs.forEach((tab, index) => {
        if (index === nearest) tab.setAttribute("aria-current", "true");
        else tab.removeAttribute("aria-current");
      });
    },

    reset() {
      track.style.transform = "";
      bar.style.transform = "";
      for (const { image } of plates) image.style.transform = "";
      for (const tab of tabs) tab.removeAttribute("aria-current");
    },
  };
}

export default function FeaturedProjects() {
  const sectionRef = useRef<HTMLElement>(null);
  useScrub(sectionRef, RAIL_QUERY, SMOOTHING, gallery);

  // Les planches hors champ sont masquées par la section : le chargement
  // différé du navigateur ne les verrait qu'au moment où elles entrent.
  useEffect(() => {
    const section = sectionRef.current;
    if (!section || !window.matchMedia(RAIL_QUERY).matches) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        for (const image of section.querySelectorAll<HTMLImageElement>("img[alt]:not([alt=''])"))
          image.loading = "eager";
        observer.disconnect();
      },
      { rootMargin: "100% 0px" }
    );
    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  const goTo = (element: HTMLElement) => {
    const section = sectionRef.current;
    if (!section || !window.matchMedia(RAIL_QUERY).matches) return;
    const rect = section.getBoundingClientRect();
    const progress = Number(element.dataset.progress ?? 0);
    window.scrollTo({
      top: window.scrollY + rect.top + progress * (rect.height - window.innerHeight),
      behavior: "smooth",
    });
  };

  return (
    <section
      ref={sectionRef}
      id="realisations"
      style={{ "--travel": `${TRAVEL}vw` } as React.CSSProperties}
      className="bg-plaster py-24 sm:py-32 rail:h-[calc(100svh+var(--travel))] rail:py-0"
    >
      <div className="overflow-x-clip rail:sticky rail:top-0 rail:flex rail:h-svh rail:flex-col">
        <div
          data-track
          className="flex flex-col gap-20 px-[clamp(1.25rem,5vw,6rem)] sm:gap-28 rail:min-h-0 rail:w-max rail:flex-1 rail:flex-row rail:gap-[5vw] rail:px-[5vw] rail:pb-[4svh] rail:pt-[9svh] rail:will-change-transform"
        >
          {/* INTRODUCTION */}

          <div
            style={{ "--w": `${INTRO}vw` } as React.CSSProperties}
            className="flex flex-col justify-between gap-10 rail:w-(--w)"
          >
            <WordReveal
              as="h2"
              text="Des projets qui tiennent leur ligne."
              className="display display-lg text-balance"
            />
            <div>
              <p className="lede max-w-md text-taupe">
                Villas, immeubles, équipements et intérieurs conçus au Togo.
                Six réalisations pour découvrir notre écriture.
              </p>
              <TextLink href="/projects" className="mt-7">
                Tous les projets
              </TextLink>
            </div>
          </div>

          {/* PLANCHES */}

          {featuredProjects.map((project, index) => {
            const large = PLATES[index] > 42;

            return (
              <article
                key={project.slug}
                data-plate
                style={{ "--w": `${PLATES[index]}vw` } as React.CSSProperties}
                className={cn("rail:w-(--w)", index % 2 === 1 && "max-lg:ml-[14vw]")}
              >
                <Link
                  href={projectHref(project)}
                  onFocus={(event) => {
                    const plate = event.currentTarget.closest<HTMLElement>("[data-plate]");
                    if (plate && event.currentTarget.matches(":focus-visible")) goTo(plate);
                  }}
                  className={cn(
                    "group group/button flex flex-col rail:h-full",
                    // Une planche sur deux est suspendue plus bas, légende au-dessus
                    index % 2 === 1 && "rail:flex-col-reverse rail:justify-start"
                  )}
                >
                  <div
                    data-frame
                    className={cn(
                      "relative overflow-hidden bg-line",
                      large ? "aspect-[4/3]" : "aspect-[4/5]",
                      "rail:aspect-auto",
                      large ? "rail:h-[60svh]" : "rail:h-[54svh]"
                    )}
                  >
                    <div className="absolute inset-0">
                      <ProjectImage
                        project={project}
                        sizes={`(max-width: 1024px) 100vw, ${Math.round(PLATES[index] * 1.15)}vw`}
                      />
                    </div>
                  </div>

                  <div
                    className={cn(
                      "grid gap-x-8 gap-y-3 py-6",
                      large && "rail:grid-cols-[auto_1fr]"
                    )}
                  >
                    <h3 className="display flex items-center gap-4 text-[clamp(1.9rem,2.9vw,3.4rem)]">
                      {project.title}
                      <ArrowSlide className="size-[0.6em]" />
                    </h3>
                    <p
                      className={cn(
                        "text-[15px] leading-6 text-taupe",
                        large && "rail:max-w-sm rail:justify-self-end"
                      )}
                    >
                      <span className="block text-ink">{project.category}</span>
                      {project.tagline}
                    </p>
                  </div>
                </Link>
              </article>
            );
          })}

          {/* SUITE */}

          <Link
            href="/projects"
            style={{ "--w": `${OUTRO}vw` } as React.CSSProperties}
            className="group/button flex flex-col justify-between gap-16 bg-brand p-7 text-white transition-colors duration-500 hover:bg-ink sm:p-10 rail:mb-6 rail:w-(--w)"
          >
            <span className="display text-[clamp(5rem,13vw,15rem)] leading-[0.8]!">
              {projects.length}
            </span>
            <span className="flex items-end justify-between gap-6">
              <span className="display display-md">Voir tous les projets</span>
              <ArrowSlide className="size-8" />
            </span>
          </Link>
        </div>

        {/* INDEX */}

        <nav
          aria-label="Aller à un projet"
          className="relative hidden border-t border-ink/12 px-[5vw] rail:block"
        >
          <span
            data-bar
            aria-hidden="true"
            className="absolute inset-x-0 -top-px h-px origin-left scale-x-0 bg-brand"
          />
          <ul className="flex justify-between py-[2svh] pr-20 text-[14px]">
            {featuredProjects.map((project) => (
              <li key={project.slug}>
                <button
                  type="button"
                  data-tab
                  onClick={(event) => goTo(event.currentTarget)}
                  className="cursor-pointer py-2 text-taupe transition-colors duration-500 hover:text-ink aria-[current=true]:text-brand"
                >
                  {project.title}
                </button>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </section>
  );
}
