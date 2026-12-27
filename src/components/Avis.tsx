import Photo from "@/components/site/Photo";
import Reveal, { RevealImage } from "@/components/site/Reveal";
import WordReveal from "@/components/site/WordReveal";
import { Container } from "@/components/site/ui";

const testimonials = [
  {
    name: "Client privé",
    project: "Villa familiale",
    text: "Une approche très professionnelle. Le rendu 3D nous a permis de visualiser parfaitement notre future villa avant même le début des travaux.",
  },
  {
    name: "Promoteur immobilier",
    project: "Immeuble résidentiel",
    text: "Gikora Architects a transformé notre vision en un projet concret, moderne et parfaitement exécuté.",
  },
  {
    name: "Partenaire construction",
    project: "Suivi de chantier",
    text: "Un suivi de chantier rigoureux et une vraie maîtrise technique. Collaboration fluide et efficace.",
  },
];

export default function Testimonials() {
  return (
    <section className="py-24 sm:py-32 lg:py-36">
      <Container>
        <div className="grid gap-x-10 gap-y-14 lg:grid-cols-12">
          <RevealImage className="aspect-[4/5] bg-plaster max-lg:order-last sm:aspect-[16/10] lg:col-span-5 lg:aspect-auto lg:h-full lg:min-h-[36rem]">
            <Photo
              src="/images/projets/villa-oasis-a-i/bureau.webp"
              alt="Bureau en bois sombre de la Villa Oasis — Gikora Architects"
              fill
              sizes="(max-width: 1024px) 100vw, 55vw"
              className="object-cover object-[52%_50%]"
            />
          </RevealImage>

          <div className="lg:col-span-6 lg:col-start-7">
            <WordReveal
              as="h2"
              text="Ce que disent nos clients."
              className="display display-lg max-w-[14ch] text-balance"
            />

            <ul className="mt-12 lg:mt-16">
              {testimonials.map((item) => (
                <li key={item.name} className="border-t border-line py-8 last:pb-0">
                  <Reveal>
                    <figure>
                      <blockquote className="text-[clamp(1.2rem,1.5vw,1.6rem)] leading-[1.42] tracking-[-0.015em]">
                        «&nbsp;{item.text}&nbsp;»
                      </blockquote>
                      <figcaption className="mt-5 flex flex-wrap gap-x-3 text-[15px] leading-6">
                        <span className="font-medium">{item.name}</span>
                        <span className="text-taupe">{item.project}</span>
                      </figcaption>
                    </figure>
                  </Reveal>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Container>
    </section>
  );
}
