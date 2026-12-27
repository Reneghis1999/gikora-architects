import { ViewTransition } from "react";

import Photo from "@/components/site/Photo";
import { projectAlt, type Project } from "@/lib/projects";
import { cn } from "@/lib/utils";

/**
 * Couverture d'un projet. Au survol, le trait traverse l'image et dévoile
 * la deuxième vue ; au clic, la photo s'agrandit jusqu'à la fiche projet
 * (transition partagée). À placer dans un parent `group` qui a ses
 * propres dimensions.
 */
export default function ProjectImage({
  project,
  sizes,
  className,
}: {
  project: Project;
  sizes: string;
  /** Classes de l'image de couverture (cadrage, parallaxe…). */
  className?: string;
}) {
  const [cover, second] = project.images;

  return (
    <>
      <ViewTransition name={`projet-${project.slug}`} share="projet" default="none">
        <span className="absolute inset-0 block overflow-hidden">
          <Photo
            src={cover.src}
            alt={projectAlt(project)}
            fill
            sizes={sizes}
            className={cn("object-cover", className)}
          />
        </span>
      </ViewTransition>

      {second && (
        // Absent sur écran tactile : la deuxième vue n'y est jamais téléchargée
        <span
          aria-hidden="true"
          data-on-hover
          className="absolute inset-0 hidden overflow-hidden [clip-path:inset(0_100%_0_0)] transition-[clip-path] duration-900 ease-line group-hover:[clip-path:inset(0_0_0_0)] group-focus-visible:[clip-path:inset(0_0_0_0)] motion-reduce:transition-none [@media(hover:hover)]:block"
        >
          <Photo
            src={second.src}
            alt=""
            fill
            fetchPriority="low"
            sizes={sizes}
            className="object-cover"
          />
        </span>
      )}
      {second && (
        <span
          aria-hidden="true"
          className="absolute inset-0 hidden -translate-x-px border-l border-brand transition-transform duration-900 ease-line group-hover:translate-x-full group-focus-visible:translate-x-full motion-reduce:hidden [@media(hover:hover)]:block"
        />
      )}
    </>
  );
}
