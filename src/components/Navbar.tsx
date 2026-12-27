"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { FaInstagram, FaTiktok, FaWhatsapp } from "react-icons/fa";

import { ArrowSlide, ButtonLink, LogoLockup } from "@/components/site/ui";
import { cn } from "@/lib/utils";
import { siteConfig, whatsappUrl } from "@/lib/site";

const navLinks = [
  { label: "Accueil", href: "/" },
  { label: "Projets", href: "/projects" },
  { label: "Services", href: "/#services" },
  { label: "Équipe", href: "/team" },
  { label: "Diaspora", href: "/diaspora" },
  { label: "Contact", href: "/contact" },
];

const socials = [
  { label: "WhatsApp", href: whatsappUrl(), icon: FaWhatsapp },
  { label: "Instagram", href: siteConfig.socials.instagram, icon: FaInstagram },
  { label: "TikTok", href: siteConfig.socials.tiktok, icon: FaTiktok },
];

export default function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  /* Transparent en haut de page, blanc ensuite ; s'efface quand on
     descend et revient dès que l'on remonte. */
  useEffect(() => {
    let last = window.scrollY;

    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 24);
      if (Math.abs(y - last) < 6) return;
      setHidden(y > last && y > 320);
      last = y;
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  /* Menu mobile : défilement bloqué, Échap pour fermer, focus conservé */
  useEffect(() => {
    if (!open) return;

    const toggle = toggleRef.current;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        toggle?.focus();
        return;
      }
      if (event.key !== "Tab" || !toggle || !panelRef.current) return;

      const links = panelRef.current.querySelectorAll<HTMLElement>("a");
      const last = links[links.length - 1];
      if (event.shiftKey && document.activeElement === toggle) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        toggle.focus();
      }
    };

    // Revenir au format ordinateur referme le menu
    const desktop = window.matchMedia("(min-width: 1024px)");
    const onDesktop = () => desktop.matches && setOpen(false);

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    desktop.addEventListener("change", onDesktop);

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
      desktop.removeEventListener("change", onDesktop);
    };
  }, [open]);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : !href.includes("#") && pathname.startsWith(href);

  return (
    <>
      <header
        style={{ viewTransitionName: "site-header" }}
        className={cn(
          "fixed inset-x-0 top-0 z-[9999] border-b transition-[translate,background-color,border-color] duration-500 ease-settle focus-within:translate-y-0",
          scrolled && !open
            ? "border-line bg-paper"
            : "border-ink/12 bg-transparent",
          hidden && !open && "-translate-y-full"
        )}
      >
        <div className="mx-auto flex h-[68px] max-w-[1760px] items-center justify-between gap-6 px-[clamp(1.25rem,5vw,6rem)] lg:grid lg:h-[76px] lg:grid-cols-[1fr_auto_1fr]">
          <Link
            href="/"
            aria-label="Gikora Architects — Accueil"
            onClick={() => setOpen(false)}
            className="w-fit"
          >
            <LogoLockup />
          </Link>

          <nav aria-label="Navigation principale" className="hidden lg:block">
            <ul className="flex items-center gap-[clamp(1.25rem,2.4vw,2.75rem)] text-[15px]">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    aria-current={isActive(link.href) ? "page" : undefined}
                    className="trace py-2"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="hidden items-center justify-end gap-7 lg:flex">
            <a
              href={`tel:${siteConfig.phoneE164}`}
              className="trace hidden whitespace-nowrap py-2 text-[15px] tabular-nums min-[1400px]:block"
            >
              {siteConfig.phoneDisplay}
            </a>
            <ButtonLink href="/contact" className="h-11 whitespace-nowrap px-5 text-[14px]">
              Démarrer un projet
            </ButtonLink>
          </div>

          {/* Deux traits qui se croisent */}
          <button
            ref={toggleRef}
            type="button"
            onClick={() => setOpen((value) => !value)}
            aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}
            aria-expanded={open}
            aria-controls="menu-mobile"
            className="relative -mr-3 flex size-12 cursor-pointer items-center justify-center lg:hidden"
          >
            {[0, 1].map((bar) => (
              <span
                key={bar}
                className={cn(
                  "absolute h-[1.5px] w-7 bg-ink transition-transform duration-500 ease-line",
                  bar === 0
                    ? open
                      ? "rotate-45"
                      : "-translate-y-[4.5px]"
                    : open
                      ? "-rotate-45"
                      : "translate-y-[4.5px]"
                )}
              />
            ))}
          </button>
        </div>
      </header>

      {/* =====================================================
          MENU MOBILE — la feuille se déroule depuis la droite,
          précédée du trait
      ====================================================== */}

      <div
        id="menu-mobile"
        ref={panelRef}
        inert={!open}
        className={cn(
          "fixed inset-0 z-[9998] flex flex-col overflow-y-auto border-l border-brand bg-plaster px-[clamp(1.25rem,5vw,6rem)] pb-7 pt-[92px] transition-[translate,visibility] duration-700 ease-line lg:hidden",
          open ? "visible translate-x-0" : "invisible translate-x-full"
        )}
      >
        <nav aria-label="Navigation mobile" className="flex-1">
          <ul>
            {navLinks.map((link, index) => (
              <li key={link.href} className="border-b border-ink/12">
                <Link
                  href={link.href}
                  onClick={() => setOpen(false)}
                  aria-current={isActive(link.href) ? "page" : undefined}
                  className="group/button flex items-center justify-between overflow-hidden py-[clamp(0.7rem,1.9svh,1.1rem)] aria-[current=page]:text-brand"
                >
                  <span
                    className={cn(
                      "display text-[clamp(1.9rem,5.2svh,2.75rem)] transition-[translate,opacity] ease-settle",
                      open
                        ? "translate-x-0 opacity-100 duration-700"
                        : "translate-x-10 opacity-0 duration-300"
                    )}
                    style={{ transitionDelay: open ? `${260 + index * 55}ms` : "0ms" }}
                  >
                    {link.label}
                  </span>
                  <ArrowSlide />
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="mt-8">
          <ButtonLink href="/contact" onClick={() => setOpen(false)} className="w-full">
            Démarrer un projet
          </ButtonLink>

          <div className="mt-5 flex items-center justify-between">
            <a
              href={`tel:${siteConfig.phoneE164}`}
              className="py-3 text-[17px] font-medium tabular-nums"
            >
              {siteConfig.phoneDisplay}
            </a>
            <ul className="-mr-3 flex">
              {socials.map(({ label, href, icon: Icon }) => (
                <li key={label}>
                  <a
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    className="flex size-11 items-center justify-center"
                  >
                    <Icon size={19} />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </>
  );
}
