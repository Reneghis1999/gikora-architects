import Reveal from "@/components/site/Reveal";
import WordReveal from "@/components/site/WordReveal";
import { Container, TextLink } from "@/components/site/ui";

export const faqs = [
  {
    q: "Quels types de projets réalisez-vous\u00a0?",
    a: "Nous réalisons des projets résidentiels, commerciaux, intérieurs et urbains, de la conception à la supervision.",
  },
  {
    q: "Comment démarre une collaboration avec votre équipe\u00a0?",
    a: "Un premier échange permet de comprendre vos besoins, suivi d’une proposition de conception adaptée.",
  },
  {
    q: "Proposez-vous des visualisations 3D réalistes\u00a0?",
    a: "Oui, nous réalisons des rendus 3D photoréalistes pour valider chaque projet avant construction.",
  },
  {
    q: "Quels sont vos délais moyens\u00a0?",
    a: "Les délais varient selon la complexité du projet, généralement entre quelques semaines et plusieurs mois.",
  },
  {
    q: "Travaillez-vous à distance avec des clients étrangers\u00a0?",
    a: "Oui, nous collaborons avec des clients internationaux grâce aux outils digitaux et aux échanges à distance.",
  },
];

export function FaqList({ items }: { items: { q: string; a: string }[] }) {
  return (
    <div className="border-t border-line">
      {items.map((item, index) => (
        <details
          key={item.q}
          data-smooth
          className="group border-b border-line"
          open={index === 0}
        >
          <summary className="flex cursor-pointer list-none items-center justify-between gap-8 py-6 text-[clamp(1.1rem,1.45vw,1.45rem)] leading-snug tracking-[-0.015em] transition-colors duration-300 hover:text-brand sm:py-7 [&::-webkit-details-marker]:hidden">
            {item.q}
            {/* Le + devient un trait */}
            <span aria-hidden="true" className="relative size-4 shrink-0">
              <span className="absolute left-0 top-1/2 h-px w-full bg-current" />
              <span className="absolute left-1/2 top-0 h-full w-px bg-current transition-transform duration-500 ease-line group-open:scale-y-0" />
            </span>
          </summary>
          <p className="max-w-2xl pb-8 pr-10 text-base leading-7 text-taupe">{item.a}</p>
        </details>
      ))}
    </div>
  );
}

export default function FAQ() {
  return (
    <section className="pb-24 sm:pb-32 lg:pb-36">
      <Container>
        <div className="grid gap-x-10 gap-y-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <WordReveal
              as="h2"
              text="Gikora répond à vos questions."
              className="display display-lg text-balance"
            />
            <Reveal delay={0.1} className="mt-7">
              <p className="lede max-w-sm text-taupe">
                Vous ne trouvez pas votre réponse&nbsp;? Écrivez-nous, nous revenons
                vers vous rapidement.
              </p>
              <TextLink href="/contact" className="mt-7">
                Poser une question
              </TextLink>
            </Reveal>
          </div>

          <Reveal delay={0.1} className="lg:col-span-6 lg:col-start-7">
            <FaqList items={faqs} />
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
