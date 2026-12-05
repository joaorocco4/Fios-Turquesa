"use client";

import { useState } from "react";

const views = ["Peça inteira", "Detalhe do ponto", "Acabamento da barra"];

export default function Gallery() {
  const [view, setView] = useState(0);
  return <figure>
    <div className="overflow-hidden aspect-[4/5]">
      <img src="/blusa.jpg" alt={`Blusa ilustrativa em crochê turquesa — ${views[view]}`} className={`crop-${view} size-full object-cover`} />
    </div>
    <figcaption className="my-3 text-sm">Imagem ilustrativa · <span aria-live="polite">{views[view]}</span></figcaption>
    <div className="flex flex-wrap gap-2">{views.map((name, i) =>
      <button key={name} type="button" aria-pressed={view === i} onClick={() => setView(i)}
        className="cursor-pointer rounded-full border px-3 py-2 text-sm aria-pressed:bg-ink aria-pressed:text-white">{name}</button>
    )}</div>
  </figure>;
}
