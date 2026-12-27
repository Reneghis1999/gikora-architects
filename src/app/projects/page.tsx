import type { Metadata } from "next";

import CallToAction from "@/components/site/CallToAction";
import { PageHero } from "@/components/site/ui";
import { pageMetadata } from "@/lib/seo";

import ProjectsClient from "./ProjectsClient";

export const metadata: Metadata = pageMetadata({
  title: "Projets — Réalisations architecturales au Togo",
  description:
    "Portfolio de Gikora Architects : villas, immeubles, résidences, complexe scolaire, équipements touristiques et aménagements intérieurs conçus à Lomé et au Togo.",
  path: "/projects",
});

export default function ProjectsPage() {
  return (
    <main>
      <PageHero
        title="Des espaces pensés pour durer."
        intro="De l’architecture résidentielle aux espaces professionnels et aux intérieurs : une sélection de projets conçus par Gikora Architects."
      />
      <ProjectsClient />
      <CallToAction
        title="Votre projet sera le prochain."
        text="Il commence par une idée et une conversation. Nous nous occupons du trait."
      />
    </main>
  );
}
