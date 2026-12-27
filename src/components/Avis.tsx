import Reveal from "@/components/site/Reveal";
import WordReveal from "@/components/site/WordReveal";
import { Container } from "@/components/site/ui";
import { cn } from "@/lib/utils";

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

// Trois colonnes décalées en escalier
const offsets = ["", "lg:mt-20", "lg:mt-40"];

export default function Testimonials() {
  return (
    <section className="py-24 sm:py-32 lg:py-44">
      <Container>
        <WordReveal
          as="h2"
          text="Ce que disent nos clients."
          className="display display-lg max-w-[14ch] text-balance"
        />

        <div className="mt-14 grid gap-x-10 gap-y-14 lg:-mt-8 lg:grid-cols-3">
          {testimonials.map((item, index) => (
            <Reveal key={item.name} delay={index * 0.1} className={cn("lg:pt-32", offsets[index])}>
              <figure className="border-t border-ink pt-6">
                <blockquote className="text-[clamp(1.2rem,1.5vw,1.6rem)] leading-[1.42] tracking-[-0.015em]">
                  « {item.text} »
                </blockquote>
                <figcaption className="mt-7 text-[15px] leading-6">
                  <span className="block font-medium">{item.name}</span>
                  <span className="block text-taupe">{item.project}</span>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
