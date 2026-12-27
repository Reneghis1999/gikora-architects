"use client";

import { useState } from "react";
import Lightbox from "yet-another-react-lightbox";
import "yet-another-react-lightbox/styles.css";

import Photo from "@/components/site/Photo";
import { RevealImage } from "@/components/site/Reveal";
import { Container } from "@/components/site/ui";
import { projectAlt, type Project, type ProjectImage } from "@/lib/projects";
import { cn } from "@/lib/utils";

type Item = ProjectImage & { index: number };

/**
 * Regroupe les vues en rangées : une image seule, puis une paire, et ainsi
 * de suite. Dans une paire, chaque image reçoit une largeur proportionnelle
 * à son format : les hauteurs s'alignent sans rien recadrer.
 */
function toRows(images: ProjectImage[]): Item[][] {
  // La couverture ouvre déjà la fiche : la galerie commence à la vue suivante
  const items = images.map((image, index) => ({ ...image, index })).slice(1);
  const rows: Item[][] = [];
  let pair = items.length % 3 === 2;

  while (items.length) {
    const next = items[0];
    // Une vue presque carrée serait démesurée seule sur toute la largeur
    const narrow = next.width / next.height < 1.5;
    const size = (pair || narrow) && items.length > 1 ? 2 : 1;
    rows.push(items.splice(0, size));
    pair = size === 1;
  }

  return rows;
}

export default function ProjectGallery({ project }: { project: Project }) {
  const [index, setIndex] = useState(-1);
  const rows = toRows(project.images);

  return (
    <>
      <Container>
        <div className="flex flex-col gap-5 lg:gap-10">
          {rows.map((row) => {
            const [first] = row;
            const alone = row.length === 1;
            const narrow = alone && first.width / first.height < 1.5;

            return (
              <div
                key={first.src}
                className={cn("flex flex-col gap-5 sm:flex-row lg:gap-10", narrow && "lg:w-2/3")}
              >
                {row.map((image) => (
                  <button
                    key={image.src}
                    type="button"
                    onClick={() => setIndex(image.index)}
                    aria-label={`Agrandir : ${projectAlt(project, image.index + 1)}`}
                    style={{ flexGrow: image.width / image.height, flexBasis: 0 }}
                    className="group block w-full min-w-0 cursor-zoom-in max-sm:flex-none!"
                  >
                    <div style={{ aspectRatio: `${image.width} / ${image.height}` }}>
                      <RevealImage className="h-full w-full bg-plaster">
                        <Photo
                          src={image.src}
                          alt={projectAlt(project, image.index + 1)}
                          fill
                          sizes={alone ? "95vw" : "(max-width: 640px) 100vw, 60vw"}
                          className="object-cover transition-transform duration-1000 ease-settle group-hover:scale-[1.035]"
                        />
                      </RevealImage>
                    </div>
                  </button>
                ))}
              </div>
            );
          })}
        </div>
      </Container>

      <Lightbox
        open={index >= 0}
        index={Math.max(0, index)}
        close={() => setIndex(-1)}
        slides={project.images.map(({ src, width, height }, view) => ({
          src,
          width,
          height,
          alt: projectAlt(project, view + 1),
        }))}
        labels={{
          Previous: "Image précédente",
          Next: "Image suivante",
          Close: "Fermer",
          Lightbox: `Galerie ${project.title}`,
        }}
        styles={{ container: { backgroundColor: "rgb(23 18 14 / 0.96)" } }}
      />
    </>
  );
}
