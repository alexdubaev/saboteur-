import type { CSSProperties, ReactNode } from "react";
import { goldCardArt, portraitTableArt, tableArt, wineCardArt } from "./art.js";
import { copy } from "./text.js";
import "./last-card-menu.css";

const materials = {
  "--gold-card": `url("${goldCardArt}")`,
  "--wine-card": `url("${wineCardArt}")`,
} as CSSProperties;

export function TableMenu({ children }: { children: ReactNode }) {
  return <main className="last-card-menu" style={materials}>
    <h1 className="visually-hidden">{copy.title}</h1>
    <picture className="table-scene" aria-hidden="true">
      <source media="(orientation: portrait)" srcSet={portraitTableArt} />
      <img src={tableArt} fetchPriority="high" width={1585} height={992} alt="" draggable={false} />
    </picture>
    {children}
  </main>;
}
