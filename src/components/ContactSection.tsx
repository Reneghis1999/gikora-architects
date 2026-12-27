import ContactForm from "@/components/ContactForm";
import Reveal from "@/components/site/Reveal";
import WordReveal from "@/components/site/WordReveal";
import { Container } from "@/components/site/ui";
import { siteConfig, whatsappUrl } from "@/lib/site";

/** Coordonnées en lignes : intitulé à gauche, valeur à droite. */
export function ContactDetails() {
  const rows = [
    { label: "Téléphone", value: siteConfig.phoneDisplay, href: `tel:${siteConfig.phoneE164}` },
    { label: "WhatsApp", value: "Écrire maintenant", href: whatsappUrl(), external: true },
    { label: "Email", value: siteConfig.email, href: `mailto:${siteConfig.email}` },
    { label: "Adresse", value: `${siteConfig.address.street}, ${siteConfig.address.city}` },
  ];

  return (
    <dl className="border-t border-current/25">
      {rows.map(({ label, value, href, external }) => (
        <div
          key={label}
          className="grid grid-cols-[5.25rem_1fr] items-baseline gap-3 sm:gap-4 border-b border-current/25 py-4 sm:grid-cols-[8rem_1fr] sm:py-5"
        >
          <dt className="text-[14px] opacity-85">{label}</dt>
          <dd className="min-w-0 text-[clamp(1rem,1.35vw,1.35rem)] min-[360px]:text-[clamp(1.05rem,1.35vw,1.35rem)] tracking-[-0.01em] [overflow-wrap:anywhere]">
            {href ? (
              <a
                href={href}
                {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                className="tap trace pb-0.5"
              >
                {value}
              </a>
            ) : (
              value
            )}
          </dd>
        </div>
      ))}
    </dl>
  );
}

export default function ContactSection() {
  return (
    <section id="contact" data-hide-whatsapp className="bg-brand py-24 text-white sm:py-32 lg:py-36">
      <Container>
        <div className="grid gap-x-10 gap-y-16 lg:grid-cols-12">
          <div className="flex flex-col justify-between gap-12 lg:col-span-6">
            <div>
              <WordReveal
                as="h2"
                text="Un projet à nous confier ?"
                className="display display-xl text-balance"
              />
              <Reveal delay={0.1}>
                <p className="lede mt-7 max-w-md text-white/85">
                  Décrivez-le en quelques lignes : nous revenons vers vous
                  rapidement pour en discuter.
                </p>
              </Reveal>
            </div>
            <Reveal>
              <ContactDetails />
            </Reveal>
          </div>

          <Reveal delay={0.1} className="lg:col-span-5 lg:col-start-8 lg:self-end">
            <ContactForm idPrefix="home-contact" tone="light" />
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
