import type { Metadata } from "next";

import DiasporaForm from "./DiasporaForm";
import { FaqList } from "@/components/Faq";
import Photo from "@/components/site/Photo";
import Reveal, { RevealImage } from "@/components/site/Reveal";
import WordReveal from "@/components/site/WordReveal";
import { ButtonLink, Container, PageHero, SectionHead } from "@/components/site/ui";
import { jsonLd, siteConfig, whatsappUrl } from "@/lib/site";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Espace Diaspora — Construire au Togo depuis l'étranger",
  description:
    "Vous vivez à l'étranger ? GIKORA Architects vous accompagne dans vos projets immobiliers au Togo : permis de construire, sécurisation foncière, suivi de chantier et gestion de vos biens.",
  path: "/diaspora",
});

/* =========================================================
   CONTENU
========================================================== */

const services = [
  {
    title: "Permis de construire",
    text: "Nous vous accompagnons dans la constitution de votre dossier et les démarches administratives nécessaires à l'obtention de votre permis de construire.",
  },
  {
    title: "Gestion de vos biens immobiliers",
    text: "Nous assurons la gestion quotidienne de vos biens : recherche de locataires, mise en location, entretien, réparations et gestion des loyers.",
  },
  {
    title: "Sécurisation foncière",
    text: "Nous vous accompagnons dans la vérification des documents de votre terrain et les démarches administratives nécessaires pour l'obtention du titre foncier.",
  },
  {
    title: "Suivi de chantier",
    text: "Nos experts assurent le contrôle de la qualité des travaux, la maîtrise du budget et le respect des délais. Vous recevez des rapports réguliers sur l'état d'avancement de votre chantier.",
  },
];

const steps = [
  "Vous nous présentez votre projet en visioconférence ou sur WhatsApp.",
  "Nous étudions votre besoin et vous proposons un accompagnement adapté.",
  "Nous assurons les démarches et le suivi de votre projet sur place, avec des rapports réguliers.",
  "Votre projet avance en toute transparence, même à distance.",
];

const faqs = [
  {
    q: "Dois-je venir au Togo pour lancer mon projet\u00a0?",
    a: "Non. Nous pouvons organiser les échanges à distance, notamment en visioconférence et par WhatsApp. Les modalités de validation des documents et les éventuelles procurations sont définies selon les démarches nécessaires.",
  },
  {
    q: "Comment suis-je informé de l'avancement\u00a0?",
    a: "Vous bénéficiez d'un suivi régulier avec des rapports sur l'état d'avancement de votre projet, accompagnés de photos et de vidéos selon les étapes.",
  },
  {
    q: "Comment se passent les paiements\u00a0?",
    a: "Les modalités de paiement sont définies en fonction de la nature de votre projet et des différentes étapes de la prestation. Les dépenses et les justificatifs vous sont communiqués pour assurer un suivi transparent.",
  },
];

const promises = [
  { value: "À distance", label: "Échanges en visioconférence ou sur WhatsApp, sans vous déplacer." },
  { value: "Photos et vidéos", label: "Des rapports réguliers sur l’avancement de votre chantier." },
  { value: "Transparence", label: "Dépenses et justificatifs communiqués à chaque étape." },
];

/* =========================================================
   PAGE
========================================================== */

export default function DiasporaPage() {
  const structuredData = [
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: faqs.map((faq) => ({
        "@type": "Question",
        name: faq.q,
        acceptedAnswer: { "@type": "Answer", text: faq.a },
      })),
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Accueil", item: siteConfig.url },
        {
          "@type": "ListItem",
          position: 2,
          name: "Espace Diaspora",
          item: `${siteConfig.url}/diaspora`,
        },
      ],
    },
  ];

  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLd(structuredData) }}
      />

      <PageHero
        title="Construisez au Togo, où que vous viviez."
        intro="Démarches administratives, sécurisation foncière, suivi de chantier, gestion de vos biens : nous sommes sur place pour vous, en toute transparence."
      >
        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
          <ButtonLink href="#contact-diaspora">Parler de mon projet</ButtonLink>
          <ButtonLink href={whatsappUrl()} variant="secondary" external>
            WhatsApp
          </ButtonLink>
        </div>
      </PageHero>

      <div className="relative aspect-[4/3] w-full overflow-hidden bg-plaster sm:aspect-[16/9] lg:aspect-auto lg:h-[88svh]">
        <Photo
          src="/images/projets/projet-abt/rt-2-photo.webp"
          alt="Villa contemporaine conçue par Gikora Architects au Togo"
          fill
          preload
          sizes="100vw"
          className="object-cover"
        />
      </div>

      <Container>
        <ul className="grid sm:grid-cols-3 sm:gap-x-10">
          {promises.map((item, index) => (
            <li key={item.value} className="border-b border-line py-7 sm:py-10">
              <Reveal delay={index * 0.08}>
                <p className="display text-[clamp(1.5rem,2vw,2.2rem)]">{item.value}</p>
                <p className="mt-3 max-w-xs text-base leading-7 text-taupe">{item.label}</p>
              </Reveal>
            </li>
          ))}
        </ul>
      </Container>

      {/* SERVICES */}

      <section className="py-24 sm:py-32 lg:py-36">
        <Container>
          <SectionHead
            title="Vos intérêts, sur place."
            intro="De la sécurisation de votre terrain à la gestion de votre patrimoine immobilier, nous mettons notre expertise à votre service, même à distance."
          />
          <ul className="mt-14 border-t border-line lg:mt-24">
            {services.map((service) => (
              <li key={service.title} className="border-b border-line">
                <Reveal className="grid gap-x-10 gap-y-4 py-8 lg:grid-cols-12 lg:py-12">
                  <h3 className="display display-md text-balance lg:col-span-6">{service.title}</h3>
                  <p className="max-w-xl text-base leading-7 text-taupe lg:col-span-5 lg:col-start-8 lg:text-lg lg:leading-8">
                    {service.text}
                  </p>
                </Reveal>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      {/* ÉTAPES */}

      <section className="bg-deep text-white">
        <div className="grid lg:grid-cols-12">
          <div className="px-[clamp(1.25rem,5vw,6rem)] py-20 lg:col-span-7 lg:py-36">
            <WordReveal as="h2" text="Comment ça marche ?" className="display display-lg" />
            <ol className="mt-12 lg:mt-20">
              {steps.map((step, index) => (
                <li key={step} className="border-t border-white/20">
                  <Reveal className="grid grid-cols-[2.5rem_1fr] gap-4 py-6 lg:grid-cols-[5rem_1fr] lg:py-8">
                    <span className="display text-2xl leading-none! text-[#c99a7b] lg:text-4xl">
                      {index + 1}
                    </span>
                    <p className="max-w-lg text-lg leading-8 text-white/85">{step}</p>
                  </Reveal>
                </li>
              ))}
            </ol>
          </div>
          <RevealImage className="aspect-[4/3] lg:col-span-5 lg:aspect-auto lg:h-full">
            <Photo
              src="/images/projets/immeuble-etn/2.webp"
              alt=""
              fill
              sizes="(max-width: 1024px) 100vw, 75vw"
              className="object-cover object-[47%_50%]"
            />
          </RevealImage>
        </div>
      </section>

      {/* FAQ */}

      <section className="py-24 sm:py-32 lg:py-36">
        <Container>
          <div className="grid gap-x-10 gap-y-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <WordReveal
                as="h2"
                text="Ce que la diaspora nous demande."
                className="display display-lg text-balance"
              />
            </div>
            <Reveal delay={0.1} className="lg:col-span-6 lg:col-start-7">
              <FaqList items={faqs} />
            </Reveal>
          </div>
        </Container>
      </section>

      {/* CONTACT */}

      <section
        id="contact-diaspora"
        data-hide-whatsapp
        className="scroll-mt-16 bg-brand py-24 text-white sm:py-32 lg:py-36"
      >
        <Container>
          <div className="grid gap-x-10 gap-y-14 lg:grid-cols-12">
            <div className="flex flex-col justify-between gap-12 lg:col-span-5">
              <div>
                <WordReveal
                  as="h2"
                  text="Présentez-nous votre projet."
                  className="display display-lg text-balance"
                />
                <p className="lede mt-7 max-w-md text-white/85">
                  Votre demande nous est transmise par email et WhatsApp s’ouvre
                  avec votre message déjà rédigé. Nous vous répondons en tenant
                  compte de votre fuseau horaire.
                </p>
              </div>
              <p className="text-[15px] text-white/85">
                WhatsApp
                <a
                  href={whatsappUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="tap trace display display-md mt-2 block w-fit text-white"
                >
                  {siteConfig.phoneDisplay}
                </a>
              </p>
            </div>
            <Reveal delay={0.1} className="lg:col-span-6 lg:col-start-7">
              <DiasporaForm />
            </Reveal>
          </div>
        </Container>
      </section>
    </main>
  );
}
