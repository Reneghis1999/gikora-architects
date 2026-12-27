import Image from "next/image";

/* =========================================================
   OUVERTURE DU SITE (une fois par session)
   Une feuille, le signe GIKORA qui se dessine, un trait — puis
   la feuille s'efface sur l'esquisse du hero, de même couleur.
   Tout est en CSS : la page se charge normalement dessous.
========================================================== */

export default function Loader() {
  return (
    <div
      data-loader
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[20000] flex items-center justify-center bg-plaster [animation:loader-out_0.35s_ease-out_0.95s_forwards]"
    >
      <Image
        src="/images/logo/gikora-mark.png"
        alt=""
        width={127}
        height={126}
        loading="eager"
        className="size-20 [animation:loader-mark_0.8s_var(--ease-line)_backwards] sm:size-24"
      />
      <span className="absolute inset-y-0 left-1/2 ml-20 w-px origin-top bg-brand [animation:loader-line_0.85s_var(--ease-line)_backwards] sm:ml-24" />
    </div>
  );
}
