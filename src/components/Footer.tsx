import Link from "next/link";

import WordReveal from "@/components/site/WordReveal";
import { LogoLockup } from "@/components/site/ui";
import { siteConfig, whatsappUrl } from "@/lib/site";

const pages = [
  { label: "Projets", href: "/projects" },
  { label: "Services", href: "/#services" },
  { label: "Le cabinet", href: "/#about" },
  { label: "Équipe", href: "/team" },
  { label: "Espace Diaspora", href: "/diaspora" },
  { label: "Contact", href: "/contact" },
];

const contacts = [
  { label: "WhatsApp", href: whatsappUrl(), external: true },
  { label: "Instagram", href: siteConfig.socials.instagram, external: true },
  { label: "TikTok", href: siteConfig.socials.tiktok, external: true },
  { label: "Téléphone", href: `tel:${siteConfig.phoneE164}` },
  { label: "Email", href: `mailto:${siteConfig.email}` },
];

const linkClass =
  "flex min-h-11 items-center whitespace-nowrap text-white/70 transition-colors duration-300 hover:text-white";

export default function Footer() {
  return (
    <footer data-hide-whatsapp className="overflow-hidden bg-deep text-white">
      <div className="mx-auto max-w-[1760px] px-[clamp(1.25rem,5vw,6rem)] pb-8 pt-16 md:pt-24">
        <div className="flex flex-col justify-between gap-14 md:flex-row md:items-start">
          <div className="max-w-sm">
            <Link href="/" aria-label="Gikora Architects — Accueil" className="block w-fit">
              <LogoLockup tone="light" />
            </Link>

            <p className="mt-7 text-base leading-relaxed text-white/70">
              Cabinet d’architecture et de construction basé à Lomé : des
              espaces contemporains, fonctionnels et faits pour durer.
            </p>
          </div>

          <ul className="grid shrink-0 grid-flow-col grid-cols-2 grid-rows-6 gap-x-8 text-base sm:gap-x-14">
            {pages.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className={linkClass}>
                  {item.label}
                </Link>
              </li>
            ))}

            {contacts.map((item) => (
              <li key={item.label}>
                <a
                  href={item.href}
                  {...(item.external
                    ? { target: "_blank", rel: "noopener noreferrer" }
                    : {})}
                  className={linkClass}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="@container mt-16 md:mt-24">
          <WordReveal
            text="Gikora Architects"
            className="display -ml-[0.05em] text-[length:20.9cqw] leading-[0.98]! md:whitespace-nowrap md:text-[length:12.55cqw]"
          />
        </div>

        <div className="mt-10 grid justify-between gap-x-10 gap-y-5 border-t border-white/15 pt-7 text-sm text-white/65 sm:grid-cols-2 lg:flex lg:items-center">
          <p>
            © {new Date().getFullYear()} {siteConfig.legalName}
          </p>

          <address className="not-italic">
            {siteConfig.address.street}, {siteConfig.address.city},{" "}
            {siteConfig.address.countryName}
          </address>

          <p>
            Site réalisé par{" "}
            <a
              href="https://asap-digital-eta.vercel.app/"
              target="_blank"
              rel="noopener noreferrer"
              className="tap font-medium text-white transition-colors duration-300 hover:text-white/60"
              aria-label="Découvrir ASAP DIGITAL"
            >
              ASAP DIGITAL
            </a>
          </p>

          {/* pr : reste à l'écart du bouton WhatsApp */}
          <a href="#" className="tap w-fit text-white transition-colors hover:text-white/60 lg:mr-16">
            Haut de page ↑
          </a>
        </div>
      </div>
    </footer>
  );
}
