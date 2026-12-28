import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

import Reveal from "@/components/site/Reveal";
import WordReveal from "@/components/site/WordReveal";
import { cn } from "@/lib/utils";

/* =========================================================
   PRIMITIVES DE LA CHARTE GIKORA
   Angles nets, filets fins, grands titres en chasse étendue.
   Le brun de la marque n'apparaît que là où il compte.
========================================================== */

export function Container({
  className,
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div
      className={cn(
        "mx-auto w-full max-w-[1760px] px-[clamp(1.25rem,5vw,6rem)]",
        className
      )}
    >
      {children}
    </div>
  );
}

type ButtonVariant = "primary" | "secondary" | "light" | "outline-light";

/* L'aplat (::before) glisse de gauche à droite au survol */
const buttonVariants: Record<ButtonVariant, string> = {
  primary: "bg-ink text-white before:bg-brand",
  secondary:
    "bg-paper text-ink ring-1 ring-inset ring-ink/20 before:bg-ink hover:text-white focus-visible:text-white",
  light: "bg-paper text-ink before:bg-ink hover:text-white focus-visible:text-white",
  "outline-light":
    "text-white ring-1 ring-inset ring-white/40 before:bg-white hover:text-ink focus-visible:text-ink",
};

export const buttonClass = (variant: ButtonVariant = "primary", className?: string) =>
  cn(
    "group/button relative isolate inline-flex h-14 shrink-0 cursor-pointer items-center justify-between gap-6 overflow-hidden px-6 text-[15px] font-medium transition-colors duration-500 ease-line",
    "before:absolute before:inset-0 before:-z-10 before:origin-right before:scale-x-0 before:transition-transform before:duration-500 before:ease-line",
    "hover:before:origin-left hover:before:scale-x-100 focus-visible:before:origin-left focus-visible:before:scale-x-100",
    buttonVariants[variant],
    className
  );

/** Flèche qui sort par la droite et revient par la gauche au survol. */
export function ArrowSlide({ className }: { className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={cn("relative block size-[18px] shrink-0 overflow-hidden", className)}
    >
      {[0, 1].map((copy) => (
        <ArrowRight
          key={copy}
          strokeWidth={1.6}
          className={cn(
            "absolute inset-0 size-full transition-transform duration-500 ease-line",
            copy === 0
              ? "group-hover/button:translate-x-[120%]"
              : "-translate-x-[120%] group-hover/button:translate-x-0"
          )}
        />
      ))}
    </span>
  );
}

export function ButtonLink({
  href,
  children,
  variant = "primary",
  arrow = true,
  external = false,
  className,
  ...rest
}: {
  href: string;
  children: React.ReactNode;
  variant?: ButtonVariant;
  arrow?: boolean;
  external?: boolean;
  className?: string;
} & Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, "href" | "className">) {
  const classes = buttonClass(variant, className);
  const content = (
    <>
      <span className="whitespace-nowrap">{children}</span>
      {arrow && <ArrowSlide />}
    </>
  );

  if (external) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={classes} {...rest}>
        {content}
      </a>
    );
  }

  return (
    <Link href={href} className={classes} {...rest}>
      {content}
    </Link>
  );
}

/** Lien de texte : filet qui se trace, flèche qui avance. */
export function TextLink({
  href,
  children,
  className,
}: {
  href: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <Link
      href={href}
      className={cn("tap group/button inline-flex items-center gap-3 text-[15px] font-medium", className)}
    >
      <span className="border-b border-current/30 pb-1 transition-colors duration-300 group-hover/button:border-current">
        {children}
      </span>
      <ArrowSlide />
    </Link>
  );
}

/** Titre de section à gauche, texte décalé à droite. */
export function SectionHead({
  title,
  intro,
  action,
  className,
  tone = "dark",
}: {
  title: string;
  intro?: React.ReactNode;
  action?: React.ReactNode;
  className?: string;
  tone?: "dark" | "light";
}) {
  return (
    <div
      className={cn(
        "grid gap-x-10 gap-y-7 lg:grid-cols-12 lg:items-end",
        className
      )}
    >
      <WordReveal
        as="h2"
        text={title}
        className="display display-lg text-balance lg:col-span-7"
      />
      {(intro || action) && (
        <Reveal delay={0.12} className="lg:col-span-4 lg:col-start-9">
          {intro && (
            <p className={cn("lede max-w-xl", tone === "light" ? "text-white/70" : "text-taupe")}>
              {intro}
            </p>
          )}
          {action && <div className={intro ? "mt-7" : undefined}>{action}</div>}
        </Reveal>
      )}
    </div>
  );
}

/** En-tête des pages intérieures. */
export function PageHero({
  title,
  intro,
  children,
}: {
  title: string;
  intro?: React.ReactNode;
  children?: React.ReactNode;
}) {
  return (
    <section className="pb-12 pt-36 sm:pb-16 sm:pt-44 lg:pt-44">
      <Container>
        <div className="grid gap-x-10 gap-y-8 lg:grid-cols-12 lg:items-end">
          <WordReveal
            as="h1"
            immediate
            text={title}
            className="display display-xl text-balance lg:col-span-8"
          />
          {(intro || children) && (
            <Reveal delay={0.25} className="lg:col-span-4 lg:pb-2">
              {intro && <p className="lede max-w-xl text-taupe">{intro}</p>}
              {children}
            </Reveal>
          )}
        </div>
      </Container>
    </section>
  );
}

export function LogoLockup({
  tone = "dark",
  className,
}: {
  /** auto : suit la navbar, blanche sur le hero de l'accueil */
  tone?: "dark" | "light" | "auto";
  className?: string;
}) {
  const light = tone === "light";

  return (
    <span className={cn("flex items-center gap-3", className)}>
      <span className="relative size-9 shrink-0">
        <Image
          src={light ? "/images/logo/gikora-mark-blanc.png" : "/images/logo/gikora-mark.png"}
          alt=""
          width={64}
          height={63}
          className={cn("size-9", tone === "auto" && "transition-opacity duration-500 nuit:opacity-0")}
        />
        {tone === "auto" && (
          <Image
            src="/images/logo/gikora-mark-blanc.png"
            alt=""
            width={64}
            height={63}
            loading="eager"
            className="absolute inset-0 size-9 opacity-0 transition-opacity duration-500 nuit:opacity-100"
          />
        )}
      </span>
      <span className={cn("leading-none", light && "text-white", tone === "dark" && "text-ink")}>
        <span className="block text-[17px] font-medium tracking-[-0.01em] [font-stretch:125%]">
          Gikora
        </span>
        <span className="mt-1 block text-[11.5px] opacity-70">Architects</span>
      </span>
    </span>
  );
}
