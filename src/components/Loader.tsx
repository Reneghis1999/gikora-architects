import LOGO from "@/lib/logo-loader.json";

/* =========================================================
   CHARGEMENT DU SITE
   Le logo et un trait qui défile, le temps que les images du
   haut de la page soient prêtes. Un passage du trait au moins,
   LIMIT au plus. Sans JavaScript ou avec les mouvements
   réduits, la page s'affiche directement.
   Le logo est celui de la navbar, tracé en vectoriel dans la page :
   il s'affiche entier sans attendre ni police ni image.
   Styles et états (.loader-on, .loader-out) : globals.css
========================================================== */

const LIMIT = 4000;
const FADE = 400;

/** À placer dans <head> : le loader est là dès le premier affichage. */
export const loaderScript = `(function(d){
  if(matchMedia("(prefers-reduced-motion: reduce)").matches)return;
  var c=d.documentElement.classList,ready=false,passed=false,done=false;
  function end(){
    if(done)return;
    done=true;
    c.replace("loader-on","loader-out");
    d.dispatchEvent(new Event("loader-out"));
    setTimeout(function(){c.remove("loader-out")},${FADE});
  }
  c.add("loader-on");
  setTimeout(end,${LIMIT});
  d.addEventListener("animationiteration",function(e){
    if(e.animationName==="loader-run"){passed=true;if(ready)end()}
  });
  d.addEventListener("DOMContentLoaded",function(){
    var images=Array.from(d.querySelectorAll('img:not([loading="lazy"])'));
    Promise.all(images.map(function(i){return i.decode().catch(function(){})})).then(function(){
      ready=true;if(passed)end()
    });
  });
})(document)`;

export default function Loader() {
  return (
    <div
      data-loader
      aria-hidden="true"
      className="fixed inset-0 z-[20000] flex flex-col items-center justify-center gap-7 bg-paper"
    >
      <svg viewBox="0 0 104.59 36" className="h-[45px] w-auto text-ink" fill="currentColor">
        <path d={LOGO.mark} />
        <path d={LOGO.gikora} />
        <path d={LOGO.architects} opacity={0.7} />
      </svg>
      <span className="relative h-[3px] w-33 overflow-hidden rounded-full bg-line">
        <span data-loader-run className="absolute inset-y-0 left-0 w-2/5 rounded-full bg-brand" />
      </span>
    </div>
  );
}
