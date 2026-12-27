"use client";

import { MotionConfig, motion, stagger } from "framer-motion";

const tags = { p: motion.p, h1: motion.h1, h2: motion.h2, h3: motion.h3 };

/**
 * Titre dont les mots montent un à un derrière un masque quand il
 * apparaît à l'écran. Les mots restent séparés par de vraies espaces :
 * le texte se lit normalement (moteurs de recherche, lecteurs d'écran)
 * et passe à la ligne tout seul.
 */
export default function WordReveal({
  text,
  className,
  as = "p",
  immediate = false,
  gap = 0.07,
}: {
  text: string;
  className?: string;
  as?: keyof typeof tags;
  /** Joue dès l'affichage (en-têtes de page) au lieu d'attendre le défilement. */
  immediate?: boolean;
  gap?: number;
}) {
  const Tag = tags[as];
  const words = text.split(" ");

  return (
    <MotionConfig reducedMotion="user">
      <Tag
        className={className}
        initial="hidden"
        {...(immediate
          ? { animate: "shown" }
          : { whileInView: "shown", viewport: { once: true, margin: "0px 0px -10% 0px" } })}
        transition={{ delayChildren: stagger(gap) }}
      >
        {words.map((word, index) => (
          <span key={`${word}-${index}`}>
            {/* Marges négatives : le masque ne coupe ni accents ni jambages */}
            <span className="-mx-[0.06em] -mb-[0.2em] -mt-[0.12em] inline-block overflow-hidden px-[0.06em] pb-[0.2em] pt-[0.12em] align-bottom">
              <motion.span
                className="inline-block"
                variants={{ hidden: { y: "125%" }, shown: { y: "0%" } }}
                transition={{ duration: 1.05, ease: [0.16, 1, 0.3, 1] }}
              >
                {word}
              </motion.span>
            </span>
            {index < words.length - 1 && " "}
          </span>
        ))}
      </Tag>
    </MotionConfig>
  );
}
