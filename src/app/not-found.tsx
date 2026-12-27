import type { Metadata } from "next";

import { ButtonLink, PageHero } from "@/components/site/ui";

export const metadata: Metadata = {
  title: "Page introuvable",
  robots: { index: false, follow: true },
  alternates: {},
};

export default function NotFound() {
  return (
    <main className="grid-paper flex min-h-[86svh] flex-col justify-end pb-10 lg:pb-16">
      <PageHero
        title="Cette page n’est pas au plan."
        intro="Le lien est peut-être incorrect ou la page a été déplacée. Revenez à l’accueil pour découvrir nos projets."
      >
        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
          <ButtonLink href="/">Retour à l’accueil</ButtonLink>
          <ButtonLink href="/projects" variant="secondary">
            Voir nos projets
          </ButtonLink>
        </div>
      </PageHero>
    </main>
  );
}
