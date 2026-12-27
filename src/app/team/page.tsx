import type { Metadata } from "next";

import Photo from "@/components/site/Photo";
import Reveal, { RevealImage } from "@/components/site/Reveal";
import CallToAction from "@/components/site/CallToAction";
import { Container, PageHero } from "@/components/site/ui";
import { pageMetadata } from "@/lib/seo";
import { cn } from "@/lib/utils";

export const metadata: Metadata = pageMetadata({
  title: "Notre équipe — Architectes et ingénieurs à Lomé",
  description:
    "Découvrez l'équipe de Gikora Architects à Lomé : architectes, ingénieurs et professionnels de la construction réunis autour d'une même exigence de qualité.",
  path: "/team",
});

const founder = {
  name: "Arthur Kofi AWAGA",
  role: "Architecte Fondateur",
  credential: "Architecte agréé à l’Ordre National des Architectes du Togo",
  image: "/team/dg.png",
};

const team = [
  {
    name: "Théodore GAMISSO",
    role: "Ingénieur des travaux & Chef Mission de Contrôle",
    image: "/team/2.jpg",
  },
  {
    name: "Walter LAKMATE",
    role: "Directeur Technique & Chef projet",
    image: "/team/5.jpg",
  },
  {
    name: "Luc GBAMADO",
    role: "Ingénieur des Travaux & Chef projet",
    image: "/team/6.jpg",
  },
  {
    name: "Judith AWAGA",
    role: "Assistante Architecte",
    image: "/team/22.jpeg",
    // Plus d'espace au-dessus de la tête que les portraits studio
    focus: "object-[50%_20%]",
  },
];

export default function TeamPage() {
  return (
    <main>
      <PageHero
        title="Des regards différents, une même vision."
        intro="Architectes, ingénieurs et professionnels de la construction, réunis à Lomé autour d’une même exigence."
      />

      {/* L'ÉQUIPE AU COMPLET, ET CE QUI LA RÉUNIT */}

      <section className="grid pb-24 sm:pb-32 lg:grid-cols-12 lg:gap-x-10 lg:pb-36">
        <div className="relative aspect-square overflow-hidden bg-plaster sm:aspect-[5/4] lg:col-span-8 lg:aspect-[4/3] 2xl:aspect-[3/2]">
          <Photo
            src="/team/gikorateam.jpg"
            alt="L’équipe de Gikora Architects réunie à Lomé"
            fill
            preload
            sizes="(max-width: 1024px) 100vw, 67vw"
            className="object-cover object-[50%_28%]"
          />
        </div>
        <Reveal className="px-[clamp(1.25rem,5vw,6rem)] pt-12 lg:col-span-4 lg:self-end lg:pl-0 lg:pt-0">
          <p className="text-[clamp(1.3rem,1.75vw,2rem)] leading-[1.38] tracking-[-0.02em] text-pretty">
            Imaginer des espaces justes, durables et profondément ancrés dans
            leur contexte : chaque projet est suivi par une équipe
            pluridisciplinaire, de la conception jusqu’au contrôle des travaux
            sur le chantier.
          </p>
        </Reveal>
      </section>

      {/* FONDATEUR */}

      <section className="bg-plaster">
        <div className="grid lg:grid-cols-12">
          <RevealImage className="aspect-[4/5] sm:aspect-[5/4] lg:col-span-6 lg:aspect-auto lg:h-[100svh]">
            <Photo
              src={founder.image}
              alt={`${founder.name}, ${founder.role} — Gikora Architects`}
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover object-top"
            />
          </RevealImage>
          <div className="flex flex-col justify-end px-[clamp(1.25rem,5vw,6rem)] py-14 lg:col-span-6 lg:py-24">
            <Reveal>
              <h2 className="display display-lg text-balance">{founder.name}</h2>
              <p className="mt-7 text-xl tracking-[-0.01em]">{founder.role}</p>
              <p className="mt-2 max-w-sm text-base leading-7 text-taupe">{founder.credential}</p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* MEMBRES */}

      <Container className="py-24 sm:py-32 lg:py-36">
        <ul className="grid grid-cols-2 gap-x-5 gap-y-12 lg:grid-cols-4 lg:gap-x-10">
          {team.map((member, index) => (
            <li key={member.name} className={cn(index % 2 === 1 && "mt-12 lg:mt-24")}>
              <RevealImage delay={index * 0.08} className="aspect-[4/5] bg-plaster">
                <Photo
                  src={member.image}
                  alt={`${member.name}, ${member.role} — Gikora Architects`}
                  fill
                  sizes="(max-width: 1024px) 50vw, 25vw"
                  className={cn("object-cover", member.focus ?? "object-top")}
                />
              </RevealImage>
              <Reveal delay={0.1 + index * 0.08}>
                <h2 className="mt-5 text-lg font-medium leading-tight tracking-[-0.01em] sm:text-xl">
                  {member.name}
                </h2>
                <p className="mt-2 text-[15px] leading-6 text-taupe">{member.role}</p>
              </Reveal>
            </li>
          ))}
        </ul>
      </Container>

      <CallToAction
        title="Rencontrons-nous."
        text="Un projet de construction, de rénovation ou d’aménagement&nbsp;? Parlons-en avec l’équipe."
        label="Parler de votre projet"
      />
    </main>
  );
}
