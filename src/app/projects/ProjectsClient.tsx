"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, MotionConfig, motion } from "framer-motion";

import ProjectImage from "@/components/site/ProjectImage";
import { ArrowSlide, Container } from "@/components/site/ui";
import { projectGroups, projectHref, projects, type ProjectGroup } from "@/lib/projects";
import { cn } from "@/lib/utils";

type Filter = "Tous" | ProjectGroup;

const filters: Filter[] = ["Tous", ...projectGroups];

/* Mise en page « planche de magazine » : les rangées alternent grande et
   petite image, puis une pleine largeur. Une image seule en fin de liste
   occupe toute la rangée. */
const RHYTHM = [7, 5, 5, 7, 12];

function span(index: number, total: number) {
  const slot = index % RHYTHM.length;
  const alone = (slot === 0 || slot === 2) && index === total - 1;
  return alone ? 12 : RHYTHM[slot];
}

const spans: Record<number, string> = {
  5: "lg:col-span-5",
  7: "lg:col-span-7",
  12: "sm:col-span-2 lg:col-span-12",
};

export default function ProjectsClient() {
  const [active, setActive] = useState<Filter>("Tous");

  const visible =
    active === "Tous" ? projects : projects.filter((project) => project.group === active);

  return (
    <MotionConfig reducedMotion="user">
      <Container>
        <div
          role="group"
          aria-label="Filtrer les projets par type"
          className="-mx-[clamp(1.25rem,5vw,6rem)] flex gap-x-8 overflow-x-auto border-b border-line px-[clamp(1.25rem,5vw,6rem)] [scrollbar-width:none] lg:mx-0 lg:px-0"
        >
          {filters.map((filter) => {
            const count =
              filter === "Tous"
                ? projects.length
                : projects.filter((project) => project.group === filter).length;
            const pressed = active === filter;

            return (
              <button
                key={filter}
                type="button"
                onClick={() => setActive(filter)}
                aria-pressed={pressed}
                className={cn(
                  "relative shrink-0 cursor-pointer py-5 text-base transition-colors duration-300 focus-visible:-outline-offset-2",
                  pressed ? "text-ink" : "text-taupe hover:text-ink"
                )}
              >
                {filter}
                <sup className="ml-1 text-[11px] tabular-nums">{count}</sup>
                {pressed && (
                  <motion.span
                    layoutId="filtre-actif"
                    className="absolute inset-x-0 bottom-0 h-0.5 bg-brand"
                    transition={{ duration: 0.5, ease: [0.65, 0, 0.15, 1] }}
                  />
                )}
              </button>
            );
          })}
        </div>

        <p aria-live="polite" className="sr-only">
          {visible.length} projet{visible.length > 1 ? "s" : ""}
        </p>

        <AnimatePresence mode="wait" initial={false}>
          <motion.ul
            key={active}
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="grid gap-x-6 gap-y-14 pb-28 pt-10 sm:grid-cols-2 sm:gap-y-16 lg:grid-cols-12 lg:gap-x-10 lg:gap-y-24 lg:pb-36 lg:pt-14"
          >
            {visible.map((project, index) => {
              const columns = span(index, visible.length);

              return (
                <motion.li
                  key={project.slug}
                  initial={{ y: 40 }}
                  whileInView={{ y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
                  className={spans[columns]}
                >
                  <Link href={projectHref(project)} className="group group/button block">
                    <div
                      className={cn(
                        "relative aspect-[4/3] overflow-hidden bg-plaster",
                        columns === 12
                          ? "sm:aspect-[16/9] lg:aspect-[21/10]"
                          : "lg:aspect-auto lg:h-[min(38vw,41rem)]"
                      )}
                    >
                      <ProjectImage
                        project={project}
                        sizes={`(max-width: 639px) 100vw, (max-width: 1023px) ${columns === 12 ? 95 : 60}vw, ${Math.round((columns / 12) * 95)}vw`}
                      />
                    </div>

                    <div
                      className={cn(
                        "mt-4 flex flex-col gap-x-6 sm:mt-5",
                        columns === 12
                          ? "sm:flex-row sm:items-start sm:justify-between"
                          : "xl:flex-row xl:items-start xl:justify-between"
                      )}
                    >
                      <h2 className="display flex items-center gap-3 whitespace-nowrap text-[clamp(1.6rem,2.3vw,2.6rem)]">
                        {project.title}
                        <ArrowSlide className="size-[0.62em]" />
                      </h2>
                      <p className="pt-1.5 text-[15px] leading-6 text-taupe text-balance xl:text-right">
                        {project.category}
                      </p>
                    </div>
                  </Link>
                </motion.li>
              );
            })}
          </motion.ul>
        </AnimatePresence>
      </Container>
    </MotionConfig>
  );
}
