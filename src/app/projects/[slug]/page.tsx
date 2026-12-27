import { ViewTransition } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import Photo from "@/components/site/Photo";
import Reveal, { RevealImage } from "@/components/site/Reveal";
import WordReveal from "@/components/site/WordReveal";
import { ArrowSlide, ButtonLink, Container } from "@/components/site/ui";
import { projectAlt, projectHref, projects } from "@/lib/projects";
import { pageMetadata } from "@/lib/seo";
import { jsonLd, siteConfig } from "@/lib/site";

import ProjectGallery from "./ProjectGallery";

type Props = { params: Promise<{ slug: string }> };

// Toutes les fiches sont générées à la construction du site
export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);
  if (!project) return {};

  return pageMetadata({
    title: `${project.title} — ${project.category}`,
    description: `${project.title}, ${project.category.toLowerCase()} (${project.location}). ${project.description}`,
    path: projectHref(project),
  });
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const index = projects.findIndex((item) => item.slug === slug);
  if (index === -1) notFound();

  const project = projects[index];
  const next = projects[(index + 1) % projects.length];
  const cover = project.images[0];

  const breadcrumb = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { name: "Accueil", path: "" },
      { name: "Projets", path: "/projects" },
      { name: project.title, path: projectHref(project) },
    ].map((item, position) => ({
      "@type": "ListItem",
      position: position + 1,
      name: item.name,
      item: `${siteConfig.url}${item.path}`,
    })),
  };

  const facts = [
    { label: "Programme", value: project.category },
    { label: "Lieu", value: project.location },
    { label: "Images", value: `${project.images.length} vues` },
  ];

  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLd(breadcrumb) }}
      />

      <section className="pt-32 sm:pt-36 lg:pt-44">
        <Container>
          <Link href="/projects" className="tap trace text-[15px] text-taupe hover:text-ink">
            ← Tous les projets
          </Link>

          <div className="mt-6 grid gap-x-10 gap-y-7 pb-10 lg:grid-cols-12 lg:items-end lg:pb-14">
            <WordReveal
              as="h1"
              immediate
              text={project.title}
              className="display text-[clamp(2.9rem,8.6vw,10.5rem)] leading-[0.94]! lg:col-span-8"
            />
            <Reveal delay={0.2} className="lg:col-span-4 lg:pb-3">
              <p className="lede max-w-md text-taupe">{project.tagline ?? project.description}</p>
            </Reveal>
          </div>
        </Container>

        <ViewTransition name={`projet-${project.slug}`} share="projet" default="none">
          <div className="relative aspect-[4/3] w-full overflow-hidden bg-plaster sm:aspect-[16/9] lg:aspect-auto lg:h-[92svh]">
            <Photo
              src={cover.src}
              alt={projectAlt(project)}
              fill
              preload
              sizes="100vw"
              className="object-cover"
            />
          </div>
        </ViewTransition>
      </section>

      {/* INTENTION */}

      <Container className="py-20 sm:py-28 lg:py-36">
        <div className="grid gap-x-10 gap-y-14 lg:grid-cols-12">
          <Reveal className="lg:col-span-8">
            <p className="display display-md leading-[1.18]! text-pretty">{project.intention}</p>
            {project.tagline && (
              <p className="lede mt-8 max-w-2xl text-taupe">{project.description}</p>
            )}
          </Reveal>

          <Reveal delay={0.1} className="lg:col-span-3 lg:col-start-10">
            <dl className="border-t border-line">
              {facts.map((fact) => (
                <div key={fact.label} className="border-b border-line py-4">
                  <dt className="text-[14px] text-taupe">{fact.label}</dt>
                  <dd className="mt-1 text-lg tracking-[-0.01em]">{fact.value}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
      </Container>

      <ProjectGallery project={project} />

      {/* SUITE */}

      <section className="mt-24 bg-plaster lg:mt-40">
        <Container className="grid gap-x-10 gap-y-10 py-16 lg:grid-cols-12 lg:items-end lg:py-24">
          <Link href={projectHref(next)} className="group/button block lg:col-span-7">
            <span className="lede text-taupe">Projet suivant</span>
            <span className="display mt-4 flex items-center gap-[0.3em] text-[clamp(2.2rem,4.6vw,5.4rem)]">
              {next.title}
              <ArrowSlide className="size-[0.55em]" />
            </span>
          </Link>
          <Link
            href={projectHref(next)}
            tabIndex={-1}
            aria-hidden="true"
            className="block lg:col-span-5"
          >
            <RevealImage className="aspect-[16/10] bg-line">
              <Photo
                src={next.images[0].src}
                alt=""
                fill
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="object-cover"
              />
            </RevealImage>
          </Link>
        </Container>
      </section>

      <section className="bg-brand text-white">
        <Container className="flex flex-col gap-8 py-14 sm:flex-row sm:items-center sm:justify-between lg:py-20">
          <p className="display display-md max-w-xl text-balance">
            Un projet de cette nature&nbsp;? <span className="whitespace-nowrap">Parlons-en.</span>
          </p>
          <ButtonLink href="/contact" variant="light">
            Démarrer un projet
          </ButtonLink>
        </Container>
      </section>
    </main>
  );
}
