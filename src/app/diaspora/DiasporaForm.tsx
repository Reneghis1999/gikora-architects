"use client";

import { useState } from "react";
import type { ChangeEvent, FormEvent } from "react";

import { fieldClass, labelClass } from "@/components/ContactForm";
import { ArrowSlide, buttonClass } from "@/components/site/ui";
import { whatsappUrl } from "@/lib/site";
import { cn } from "@/lib/utils";

const projectTypes = [
  "Construire une maison",
  "Suivi d'un chantier en cours",
  "Gestion d'un bien existant",
  "Achat / vérification d'un terrain",
  "Autre",
];

const emptyForm = {
  name: "",
  country: "",
  phone: "",
  email: "",
  type: projectTypes[0],
  message: "",
  website: "", // champ piège anti-spam (invisible)
};

type Status = "idle" | "sending" | "sent" | "error";

export default function DiasporaForm() {
  const [form, setForm] = useState(emptyForm);
  const [status, setStatus] = useState<Status>("idle");

  const update = (
    e: ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >
  ) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();

    const text = [
      "Bonjour GIKORA, je vous contacte depuis l'espace Diaspora.",
      "",
      `Nom : ${form.name}`,
      `Pays de résidence : ${form.country}`,
      `Téléphone / WhatsApp : ${form.phone}`,
      ...(form.email ? [`Email : ${form.email}`] : []),
      `Projet : ${form.type}`,
      "",
      form.message,
    ].join("\n");

    // WhatsApp est ouvert immédiatement (dans le clic) pour ne pas
    // être bloqué par le navigateur…
    window.open(whatsappUrl(text), "_blank", "noopener,noreferrer");

    // …et la demande est aussi envoyée par email au cabinet,
    // afin qu'aucun contact ne soit perdu.
    setStatus("sending");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        keepalive: true,
        body: JSON.stringify({
          source: "diaspora",
          name: form.name,
          country: form.country,
          phone: form.phone,
          email: form.email,
          projectType: form.type,
          message: form.message,
          website: form.website,
        }),
      });

      setStatus(res.ok ? "sent" : "error");
      if (res.ok) setForm(emptyForm);
    } catch {
      setStatus("error");
    }
  };

  return (
    <form onSubmit={handleSubmit} className="relative grid gap-9">
      {/* HONEYPOT — invisible pour les humains */}

      <div
        aria-hidden="true"
        className="absolute -left-[9999px] h-px w-px overflow-hidden"
      >
        <label htmlFor="diaspora-website">Ne pas remplir ce champ</label>
        <input
          id="diaspora-website"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={form.website}
          onChange={update}
        />
      </div>

      <div className="grid gap-x-10 gap-y-9 sm:grid-cols-2">
        <div>
          <label htmlFor="diaspora-name" className={labelClass}>
            Nom complet *
          </label>
          <input
            id="diaspora-name"
            name="name"
            required
            minLength={2}
            maxLength={100}
            autoComplete="name"
            value={form.name}
            onChange={update}
            className={fieldClass}
          />
        </div>

        <div>
          <label htmlFor="diaspora-country" className={labelClass}>
            Pays de résidence *
          </label>
          <input
            id="diaspora-country"
            name="country"
            required
            maxLength={80}
            autoComplete="country-name"
            value={form.country}
            onChange={update}
            className={fieldClass}
          />
        </div>

        <div>
          <label htmlFor="diaspora-phone" className={labelClass}>
            Téléphone / WhatsApp *
          </label>
          <input
            id="diaspora-phone"
            name="phone"
            type="tel"
            required
            maxLength={30}
            autoComplete="tel"
            value={form.phone}
            onChange={update}
            className={fieldClass}
          />
        </div>

        <div>
          <label htmlFor="diaspora-email" className={labelClass}>
            Email (facultatif)
          </label>
          <input
            id="diaspora-email"
            name="email"
            type="email"
            maxLength={254}
            autoComplete="email"
            value={form.email}
            onChange={update}
            className={fieldClass}
          />
        </div>
      </div>

      <div>
        <label htmlFor="diaspora-type" className={labelClass}>
          Type de projet
        </label>
        <select
          id="diaspora-type"
          name="type"
          value={form.type}
          onChange={update}
          className={cn(fieldClass, "cursor-pointer [&>option]:text-ink")}
        >
          {projectTypes.map((type) => (
            <option key={type} value={type}>
              {type}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label htmlFor="diaspora-message" className={labelClass}>
          Votre projet
        </label>
        <textarea
          id="diaspora-message"
          name="message"
          rows={4}
          maxLength={5000}
          value={form.message}
          onChange={update}
          placeholder="Ville, terrain, budget, délais…"
          className={cn(fieldClass, "resize-none")}
        />
      </div>

      <button
        type="submit"
        disabled={status === "sending"}
        className={cn(
          buttonClass("light"),
          "disabled:cursor-not-allowed disabled:opacity-60 sm:w-fit"
        )}
      >
        <span>{status === "sending" ? "Envoi en cours…" : "Envoyer ma demande"}</span>
        <ArrowSlide />
      </button>

      <p aria-live="polite" className="-mt-3 min-h-6 text-[15px] leading-6">
        {status === "sent" &&
          "Merci ! Votre demande nous a bien été transmise. Finalisez l’envoi dans WhatsApp pour échanger directement avec nous."}
        {status === "error" &&
          "Votre message WhatsApp est prêt : finalisez l’envoi dans WhatsApp pour nous joindre."}
      </p>
    </form>
  );
}
