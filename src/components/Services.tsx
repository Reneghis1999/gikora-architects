"use client";

import { useState } from "react";

import Photo from "@/components/site/Photo";
import Reveal from "@/components/site/Reveal";
import { ButtonLink, Container, SectionHead } from "@/components/site/ui";
import { cn } from "@/lib/utils";

const services = [
  {
    title: "Architecture",
    description:
      "Des bâtiments contemporains, de l’esquisse à la validation technique et au permis de construire.",
    points: ["Esquisse et avant-projet", "Plans techniques", "Dossier de permis de construire"],
    image: "/images/projets/complexe-scolaire/2.webp",
    alt: "Façade en terre cuite ajourée d’un complexe scolaire à Lomé",
    focus: "object-[42%_50%]",
  },
  {
    title: "Conception architecturale",
    description:
      "Votre projet visible avant d’exister : volumes, lumière et matières validés en images.",
    points: ["Modélisation 3D", "Rendus photoréalistes", "Vues intérieures et extérieures"],
    image: "/images/services/etude-conception.webp",
    alt: "Équipe de Gikora Architects travaillant sur un plan",
    focus: "object-center",
  },
  {
    title: "Construction",
    description:
      "La réalisation des travaux et leur supervision, pour que le bâti reste fidèle au dessin.",
    points: ["Contrôle de la qualité", "Maîtrise du budget et des délais", "Rapports réguliers"],
    image: "/images/services/suivi-de-chantier-equipe.webp",
    alt: "Ingénieurs en réunion sur un terrain de chantier",
    focus: "object-[70%_50%]",
  },
  {
    title: "Aménagement et espaces",
    description:
      "Des intérieurs élégants et des espaces extérieurs pensés pour les usages de tous les jours.",
    points: ["Design d’intérieur", "Matériaux, ambiances et finitions", "Aménagement urbain"],
    image: "/images/projets/f-e-appartement/1.webp",
    alt: "Cuisine en bois clair et escalier hélicoïdal du projet F-E Appartement",
    focus: "object-center",
  },
  {
    title: "Accompagnement des projets",
    description:
      "Un interlocuteur du premier échange à la livraison, sur place ou depuis l’étranger.",
    points: ["Assistance à la maîtrise d’ouvrage", "Expertise immobilière", "Espace Diaspora"],
    image: "/team/3.jpg",
    alt: "Trois membres de l’équipe Gikora Architects",
    focus: "object-[50%_20%]",
  },
];

export default function Services() {
  const [active, setActive] = useState(0);
  const [previous, setPrevious] = useState(0);

  const select = (index: number) => {
    if (index === active) return;
    setPrevious(active);
    setActive(index);
  };

  return (
    <section id="services" data-gallery className="bg-deep py-24 text-white sm:py-32 lg:py-36">
      <Container>
        <SectionHead
          tone="light"
          title="Une approche globale de l’architecture."
          intro="Créativité, maîtrise technique et vision contemporaine, de la première idée jusqu’à la réalisation."
        />

        <div className="mt-14 grid gap-x-10 lg:mt-24 lg:grid-cols-12">
          {/* LISTE — un métier ouvert à la fois */}

          <ul className="border-t border-white/20 lg:col-span-6">
            {services.map((service, index) => {
              const open = index === active;

              return (
                <li key={service.title} className="border-b border-white/20">
                  <h3>
                    <button
                      type="button"
                      id={`service-${index}`}
                      aria-expanded={open}
                      aria-controls={`service-${index}-details`}
                      onClick={() => select(index)}
                      className="group flex w-full cursor-pointer items-center justify-between gap-6 py-5 text-left sm:py-7"
                    >
                      <span
                        className={cn(
                          "display text-[clamp(1.55rem,2.75vw,3.1rem)] transition-[opacity,translate] duration-700 ease-settle",
                          open
                            ? "opacity-100"
                            : "opacity-45 group-hover:translate-x-3 group-hover:opacity-100"
                        )}
                      >
                        {service.title}
                      </span>
                      {/* Le + devient un trait */}
                      <span aria-hidden="true" className="relative size-5 shrink-0">
                        <span className="absolute left-0 top-1/2 h-px w-full bg-current" />
                        <span
                          className={cn(
                            "absolute left-1/2 top-0 h-full w-px bg-current transition-transform duration-500 ease-line",
                            open && "scale-y-0"
                          )}
                        />
                      </span>
                    </button>
                  </h3>

                  <div
                    id={`service-${index}-details`}
                    role="region"
                    aria-labelledby={`service-${index}`}
                    inert={!open}
                    className={cn(
                      "grid transition-[grid-template-rows,opacity] duration-700 ease-settle",
                      open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                    )}
                  >
                    <div className="overflow-hidden">
                      <div className="grid gap-x-10 gap-y-6 pb-9 sm:grid-cols-2">
                        <p className="lede max-w-md text-white/75">{service.description}</p>
                        <ul className="space-y-2.5 text-[15px] text-white/75">
                          {service.points.map((point) => (
                            <li key={point} className="flex gap-3">
                              <span
                                aria-hidden="true"
                                className="mt-[0.7em] h-px w-4 shrink-0 bg-[#c79a72]"
                              />
                              {point}
                            </li>
                          ))}
                        </ul>

                        <div className="relative aspect-[4/3] overflow-hidden sm:col-span-2 lg:hidden">
                          <Photo
                            src={service.image}
                            alt={service.alt}
                            fill
                            sizes="100vw"
                            className={cn("object-cover", service.focus)}
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>

          {/* IMAGE — balayée par le trait à chaque changement */}

          <div className="hidden lg:col-span-5 lg:col-start-8 lg:block">
            <div className="sticky top-28 aspect-[4/5] max-h-[calc(100svh-9rem)] w-full overflow-hidden bg-white/5">
              {services.map((service, index) => (
                <div
                  key={service.title}
                  aria-hidden={index !== active}
                  className={cn(
                    "absolute inset-0",
                    index === active
                      ? "z-20 motion-safe:animate-[wipe_1s_var(--ease-line)]"
                      : index === previous
                        ? "z-10"
                        : "invisible"
                  )}
                >
                  <Photo
                    src={service.image}
                    alt={service.alt}
                    fill
                    sizes="42vw"
                    className={cn("object-cover", service.focus)}
                  />
                </div>
              ))}
            </div>
          </div>
        </div>

        <Reveal className="mt-14">
          <ButtonLink href="/contact" variant="light">
            Parler de mon projet
          </ButtonLink>
        </Reveal>
      </Container>
    </section>
  );
}
