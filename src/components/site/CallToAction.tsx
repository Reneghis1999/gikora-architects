import Reveal from "@/components/site/Reveal";
import WordReveal from "@/components/site/WordReveal";
import { ButtonLink, Container } from "@/components/site/ui";

/** Fin de page : grande invitation sur papier millimétré. */
export default function CallToAction({
  title,
  text,
  label = "Démarrer un projet",
}: {
  title: string;
  text: string;
  label?: string;
}) {
  return (
    <section className="grid-paper border-t border-line py-28 sm:py-36 lg:py-48">
      <Container>
        <WordReveal
          as="h2"
          text={title}
          className="display display-xl max-w-[14ch] text-balance"
        />
        <Reveal
          delay={0.1}
          className="mt-10 flex flex-col gap-8 sm:flex-row sm:items-center sm:gap-14 lg:mt-14"
        >
          <ButtonLink href="/contact">{label}</ButtonLink>
          <p className="lede max-w-md text-taupe">{text}</p>
        </Reveal>
      </Container>
    </section>
  );
}
