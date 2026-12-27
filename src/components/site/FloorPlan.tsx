/* =========================================================
   PLAN DE VILLA — dessiné étape par étape
   Chaque groupe `data-s` correspond à une étape de la méthode ;
   sa variable --d (0 → 1) trace ses lignes et fait apparaître
   ses aplats. Sans animation (--d: 1), le plan est complet.
   Purement illustratif : masqué aux lecteurs d'écran.
========================================================== */

// Murs porteurs puis cloisons (axes ; l'épaisseur vient du trait)
const walls = [
  "M175 470H150V400",
  "M150 320V225",
  "M150 165V130H195",
  "M255 130H335",
  "M385 130H420V210H455",
  "M535 210H570V350",
  "M570 450V470H540",
  "M440 470H400",
  "M260 470H215",
  "M300 130V250",
  "M150 250H250",
  "M280 250H360",
  "M300 190H350",
  "M380 190H420",
  "M420 210V300",
  "M470 330H570",
];

// Baies : [x1, y1, x2, y2]
const windows: [number, number, number, number][] = [
  [195, 130, 255, 130],
  [335, 130, 385, 130],
  [455, 210, 535, 210],
  [570, 350, 570, 450],
  [440, 470, 540, 470],
  [260, 470, 400, 470],
  [150, 320, 150, 400],
  [150, 165, 150, 225],
];

const trees = [
  [104, 112, 26],
  [100, 520, 32],
  [622, 128, 32],
  [628, 536, 22],
];

const checks = [
  [225, 190],
  [285, 365],
  [360, 160],
  [495, 270],
  [495, 400],
];

const stroke = "[stroke-dasharray:1] [stroke-dashoffset:calc(1-var(--d,1))]";
const fade = "opacity-[var(--d,1)]";

/** Ligne tracée au fil de l'étape. */
function Line({ d, className }: { d: string; className?: string }) {
  return <path d={d} pathLength={1} fill="none" className={`${stroke} ${className ?? ""}`} />;
}

export default function FloorPlan({ className }: { className?: string }) {
  return (
    <svg viewBox="28 28 664 584" className={className} aria-hidden="true" focusable="false">
      {/* 8 — Remise des clés : la maison s'éclaire */}
      <g data-s="8" className={fade}>
        <path d="M150 130H420V210H570V470H150Z" className="fill-[#f3d9b4]" />
      </g>

      {/* 4 — Rendus 3D : sols, mobilier, jardin */}
      <g data-s="4" className="stroke-ink/55" strokeWidth="1.1">
        <g className={fade} stroke="none">
          <rect x="150" y="130" width="150" height="120" className="fill-brand/18" />
          <rect x="300" y="130" width="120" height="60" className="fill-ink/7" />
          <rect x="420" y="210" width="150" height="120" className="fill-ink/7" />
          <rect x="250" y="476" width="320" height="58" className="fill-brand/12" />
          <rect x="598" y="236" width="40" height="190" className="fill-[#a9c4d4]/60" />
          {trees.map(([x, y, r]) => (
            <circle key={x} cx={x} cy={y} r={r} className="fill-[#7d8a6a]/25" />
          ))}
        </g>
        {/* Lit et chevets */}
        <Line d="M178 142h72v78h-72z M178 162h72 M186 146h26v12h-26z M216 146h26v12h-26z" />
        {/* Salle d'eau */}
        <Line d="M310 140h22v40h-22z M346 140h28v14h-28z M396 140h14v20h-14z" />
        {/* Cuisine */}
        <Line d="M430 220h132v22h-108v60h-24z M470 268h66v22h-66z M448 226h14v10h-14z" />
        {/* Repas */}
        <Line d="M468 376h64v44h-64z M476 362h14v10h-14z M508 362h14v10h-14z M476 424h14v10h-14z M508 424h14v10h-14z" />
        {/* Séjour */}
        <Line d="M178 300h30v110h-30z M208 300h-20v110h20 M232 330h44v50h-44z M330 322h36v36h-36z M330 376h36v36h-36z" />
        {/* Terrasse, bassin, arbres */}
        <Line d="M250 476h320v58h-320z M250 490h320 M250 505h320 M250 520h320" className="stroke-brand/50" />
        <Line d="M598 236h40v190h-40z" />
        {trees.map(([x, y, r]) => (
          <Line
            key={x}
            d={`M${x - r} ${y}a${r} ${r} 0 1 0 ${r * 2} 0a${r} ${r} 0 1 0 ${-r * 2} 0 M${x} ${y - r}V${y + r} M${x - r} ${y}H${x + r}`}
            className="stroke-ink/35"
          />
        ))}
      </g>

      {/* 1 — Premier échange : la parcelle, le nord */}
      <g data-s="1" strokeWidth="1.2" className="stroke-ink/60">
        <Line d="M56 60H664V584H56Z" />
        <g className={fade}>
          <path d="M44 60H68 M56 48V72 M652 60H676 M664 48V72 M44 584H68 M56 572V596 M652 584H676 M664 572V596" />
          <path d="M630 60V32 M623 41L630 31L637 41" fill="none" className="stroke-brand" />
          <text x="646" y="47" stroke="none" className="fill-brand text-[15px]">N</text>
        </g>
      </g>

      {/* 2 — Esquisse : les usages, à main levée (s'effacent avec les plans) */}
      <g data-s="2" data-draft className="stroke-brand" strokeWidth="1.6">
        <Line d="M152 192C148 138 214 122 268 130C330 138 306 238 240 246C184 252 156 236 152 192C151 180 154 168 162 156" />
        <Line d="M156 352C152 282 230 262 300 268C392 274 410 330 396 396C380 462 270 474 212 454C168 440 158 400 156 352C156 338 160 322 170 308" />
        <Line d="M426 300C420 238 470 212 516 220C574 230 578 330 566 396C556 456 480 466 448 426C428 400 428 346 426 300" />
        <Line d="M236 500C300 480 470 478 566 494C590 500 584 536 548 540C450 552 320 552 262 540C232 534 220 512 236 500" />
        <g className={`${fade} fill-brand text-[17px]`} stroke="none">
          <text x="206" y="196">Nuit</text>
          <text x="256" y="372">Séjour</text>
          <text x="474" y="340">Repas</text>
          <text x="372" y="520">Terrasse</text>
        </g>
      </g>

      {/* 3 — Plans : murs en double trait, portes et baies */}
      <g data-s="3">
        {walls.map((d) => (
          <Line key={d} d={d} className="stroke-ink [stroke-width:10]" />
        ))}
        {walls.map((d) => (
          <Line key={d} d={d} className="stroke-white [stroke-width:7.6]" />
        ))}
        <g className="stroke-ink" strokeWidth="1">
          {windows.map(([x1, y1, x2, y2]) => {
            const [dx, dy] = y1 === y2 ? [0, 4.5] : [4.5, 0];
            return (
              <Line
                key={`${x1}-${y1}`}
                d={[-1, 0, 1]
                  .map((k) => `M${x1 + dx * k} ${y1 + dy * k}L${x2 + dx * k} ${y2 + dy * k}`)
                  .join("")}
              />
            );
          })}
          <Line d="M250 250V220A30 30 0 0 1 280 250" />
          <Line d="M350 190V220A30 30 0 0 0 380 190" />
          <Line d="M175 470V430A40 40 0 0 1 215 470" />
        </g>
      </g>

      {/* 5 — Permis de construire : les cotes */}
      <g data-s="5" className="stroke-brand" strokeWidth="1.1">
        <Line d="M150 92H570 M150 84V100 M420 84V100 M570 84V100" />
        <Line d="M112 160V470 M104 160H120 M104 250H120 M104 470H120" />
        <Line d="M146 96L154 88 M416 96L424 88 M566 96L574 88 M108 164L116 156 M108 254L116 246 M108 474L116 466" />
        <g className={`${fade} fill-brand text-[13px]`} stroke="none">
          <text x="285" y="84" textAnchor="middle">9,00</text>
          <text x="495" y="84" textAnchor="middle">5,00</text>
          <text transform="translate(104 360) rotate(-90)" textAnchor="middle">7,30</text>
        </g>
      </g>

      {/* 6 — Suivi de chantier : les murs montent */}
      <g data-s="6">
        {walls.map((d) => (
          <Line key={d} d={d} className="stroke-ink [stroke-width:10]" />
        ))}
      </g>

      {/* 7 — Contrôle qualité */}
      <g data-s="7">
        {checks.map(([x, y]) => (
          <g key={`${x}-${y}`}>
            <circle cx={x} cy={y} r="13" className={`${fade} fill-brand`} />
            <Line d={`M${x - 5} ${y}l3.6 4l6.6-8`} className="stroke-white [stroke-width:2]" />
          </g>
        ))}
      </g>

      {/* 8 — L'entrée */}
      <g data-s="8" className="stroke-brand" strokeWidth="1.6">
        <Line d="M195 566V492 M187 502L195 490L203 502" />
      </g>
    </svg>
  );
}
