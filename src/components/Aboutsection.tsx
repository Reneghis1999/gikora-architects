
import Photo from "@/components/site/Photo";
import Reveal, { RevealImage } from "@/components/site/Reveal";
import { Container, SectionHead, TextLink } from "@/components/site/ui";

const commitments = [
  "Architecte agréé ONAT",
  "Rendus 3D avant travaux",
  "Suivi de chantier transparent",
  "Accompagnement à distance",
];

const stats = [
  { value: "50+", label: "Projets réalisés" },
  { value: "6+", label: "Années d’expérience" },
  { value: "6", label: "Pays d’intervention" },
  { value: "9", label: "Membres dans l’équipe" },
];

export default function Aboutsection() {
  return (
    <section id="about" className="scroll-mt-0">
      {/* ENGAGEMENTS — une ligne, juste sous le hero */}

      <div className="border-b border-line">
        <Container>
          <ul className="grid gap-x-10 gap-y-3 py-6 text-[15px] sm:grid-cols-2 lg:flex lg:justify-between lg:py-7">
            {commitments.map((item) => (
              <li key={item} className="flex items-center gap-3">
                <span aria-hidden="true" className="h-4 w-px bg-brand" />
                {item}
              </li>
            ))}
          </ul>
        </Container>
      </div>

      <Container className="py-24 sm:py-32 lg:py-36">
        <SectionHead
          title="Nous imaginons les espaces de demain."
          intro="Une architecture contemporaine : des lieux singuliers, fonctionnels et profondément intégrés à leur environnement."
          action={<TextLink href="/team">Découvrir l’équipe</TextLink>}
        />

        {/* Composition décalée : le bâtiment et les chiffres, puis la personne
            qui le dessine */}

        <div className="mt-14 grid gap-x-10 gap-y-12 sm:grid-cols-2 lg:mt-20 lg:grid-cols-12 lg:grid-rows-[auto_1fr] lg:gap-y-0">
          <RevealImage className="aspect-[4/3] bg-plaster max-lg:-mx-[clamp(1.25rem,5vw,6rem)] sm:col-span-2 lg:col-span-8 lg:-ml-[max(clamp(1.25rem,5vw,6rem),calc((100vw-1760px)/2+6rem))] lg:aspect-[16/10]">
            <Photo
              src="/images/projets/projet-fa/i2.webp"
              alt="Projet FA, résidence familiale en triplex — Gikora Architects"
              fill
              sizes="(max-width: 1024px) 100vw, 70vw"
              className="parallax object-cover"
            />
          </RevealImage>

          <figure className="w-4/5 justify-self-end max-lg:sm:order-last sm:w-full lg:col-span-4 lg:col-start-9 lg:row-span-2 lg:row-start-1 lg:mt-32 lg:w-full">
            <RevealImage delay={0.1} className="aspect-[4/5] bg-plaster">
              <Photo
                src="/team/dg.png"
                alt="Arthur Kofi Awaga, architecte fondateur de Gikora Architects"
                fill
                sizes="(max-width: 639px) 80vw, (max-width: 1023px) 46vw, 32vw"
                className="object-cover object-[50%_15%]"
              />
            </RevealImage>
            <Reveal>
              <figcaption className="mt-5">
                <span className="block text-lg font-medium">Arthur Kofi Awaga</span>
                <span className="mt-1 block text-[15px] leading-6 text-taupe">
                  Architecte fondateur, agréé à l’Ordre National des Architectes
                  du Togo
                </span>
              </figcaption>
            </Reveal>
          </figure>

          <dl className="grid grid-cols-2 gap-x-10 gap-y-10 max-lg:sm:self-end lg:col-span-8 lg:col-start-1 lg:row-start-2 lg:grid-cols-4 lg:gap-x-8 lg:self-end lg:pt-14">
            {stats.map((stat, index) => (
              <Reveal
                key={stat.label}
                delay={index * 0.07}
                className="flex flex-col-reverse justify-end gap-4"
              >
                <dt className="border-t border-line pt-4 text-[15px] text-taupe">{stat.label}</dt>
                <dd className="display text-[clamp(3rem,4.9vw,5.5rem)] leading-[0.9]!">
                  {stat.value}
                </dd>
              </Reveal>
            ))}
          </dl>
        </div>
      </Container>
    </section>
  );
}
