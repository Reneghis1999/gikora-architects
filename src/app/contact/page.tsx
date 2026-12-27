import type { Metadata } from "next";

import ContactForm from "@/components/ContactForm";
import { ContactDetails } from "@/components/ContactSection";
import Photo from "@/components/site/Photo";
import Reveal, { RevealImage } from "@/components/site/Reveal";
import WordReveal from "@/components/site/WordReveal";
import { Container, PageHero } from "@/components/site/ui";
import { pageMetadata } from "@/lib/seo";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = pageMetadata({
  title: "Contact — Parlons de votre projet",
  description:
    "Contactez Gikora Architects à Lomé (Atigangomé Sanol) pour votre projet de construction, de rénovation ou de design d'intérieur. Téléphone, WhatsApp, email et formulaire.",
  path: "/contact",
});

const socials = [
  { label: "Instagram", href: siteConfig.socials.instagram },
  { label: "TikTok", href: siteConfig.socials.tiktok },
];

const reassurance = [
  {
    title: "Sur rendez-vous",
    text: "Nous vous accueillons au cabinet, à Atigangomé Sanol, pour échanger autour de votre projet.",
  },
  {
    title: "À distance aussi",
    text: "Échanges possibles en visioconférence ou sur WhatsApp, où que vous soyez.",
  },
  {
    title: "Togo et diaspora",
    text: "Nous accompagnons des projets à Lomé, partout au Togo et pour la diaspora.",
  },
];

export default function ContactPage() {
  return (
    <main>
      <PageHero
        title="Parlons de votre projet."
        intro="Une idée, un projet de construction ou simplement une première réflexion&nbsp;? Échangeons ensemble et donnons forme à votre vision."
      />

      {/* COORDONNÉES + FORMULAIRE */}

      <section data-hide-whatsapp className="pb-24 pt-6 sm:pb-32 lg:pb-36 lg:pt-12">
        <Container>
          <div className="grid gap-x-10 gap-y-16 lg:grid-cols-12 lg:grid-rows-[auto_1fr] lg:gap-y-14">
            <Reveal className="lg:col-span-5">
              <ContactDetails />
              <p className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-[15px] text-taupe">
                Suivez notre travail
                {socials.map(({ label, href }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="tap trace text-ink"
                  >
                    {label}
                  </a>
                ))}
              </p>
            </Reveal>

            <Reveal delay={0.1} className="lg:col-span-6 lg:col-start-7 lg:row-span-2">
              <div className="bg-plaster px-6 py-10 sm:px-12 sm:py-14 xl:px-16 xl:py-16">
                <h2 className="display display-md text-balance">Décrivez-le en quelques lignes.</h2>
                <p className="mb-10 mt-4 max-w-lg text-base leading-7 text-taupe">
                  Type de projet, ville, surface, budget, délais : plus vous nous
                  donnez de détails, plus notre réponse sera précise. Les champs
                  marqués * sont obligatoires.
                </p>
                <ContactForm idPrefix="contact-page" />
              </div>
            </Reveal>

            {/* L’équipe, sous les coordonnées */}
            <RevealImage className="aspect-[5/4] bg-plaster lg:col-span-5 lg:row-start-2 lg:aspect-auto lg:min-h-80">
              <Photo
                src="/team/3.jpg"
                alt="Trois membres de l’équipe Gikora Architects"
                fill
                sizes="(max-width: 1024px) 100vw, 45vw"
                className="object-cover object-[50%_20%]"
              />
            </RevealImage>
          </div>

          <ul className="mt-20 grid gap-x-10 gap-y-8 sm:grid-cols-3 lg:mt-32">
            {reassurance.map(({ title, text }, index) => (
              <li key={title}>
                <Reveal delay={index * 0.08} className="border-t border-line pt-6">
                  <h3 className="text-xl font-medium tracking-[-0.015em]">{title}</h3>
                  <p className="mt-2 max-w-sm text-base leading-7 text-taupe">{text}</p>
                </Reveal>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      {/* CARTE */}

      <section className="grid lg:grid-cols-12">
        <div className="bg-brand px-[clamp(1.25rem,5vw,6rem)] py-16 text-white sm:py-20 lg:col-span-5 lg:flex lg:flex-col lg:justify-between lg:gap-16 lg:py-24">
          <WordReveal
            as="h2"
            text="Venez nous rencontrer."
            className="display display-lg text-balance"
          />
          <Reveal className="mt-8 lg:mt-0">
            <address className="text-xl not-italic leading-8 tracking-[-0.01em]">
              {siteConfig.address.street}
              <br />
              {siteConfig.address.city}, {siteConfig.address.countryName}
            </address>
            <p className="mt-4 max-w-sm text-base leading-7 text-white/85">
              Nous vous accueillons sur rendez-vous pour imaginer ensemble les
              premières lignes de votre projet.
            </p>
          </Reveal>
        </div>
        <div className="relative h-[420px] bg-plaster sm:h-[520px] lg:col-span-7 lg:h-[82svh]">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m17!1m12!1m3!1d3966.405004675778!2d1.1401157749902824!3d6.2101935937776735!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m2!1m1!2zNsKwMTInMzYuNyJOIDHCsDA4JzMzLjciRQ!5e0!3m2!1sfr!2stg!4v1761693680740!5m2!1sfr!2stg"
            className="absolute inset-0 h-full w-full saturate-[.35] transition-[filter] duration-700 hover:saturate-100"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title="Localisation de Gikora Architects à Lomé"
          />
        </div>
      </section>
    </main>
  );
}
