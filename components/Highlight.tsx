import type { CSSProperties } from "react";

const colours = {
  blue: "",
  gold: "highlight-gold",
  pink: "highlight-pink",
  green: "highlight-green",
};

export type HighlightColour = keyof typeof colours;

export default function Highlight({ colour = "blue", sweep, children }: { colour?: HighlightColour; sweep?: string; children: string }) {
  return (
    <mark className={`highlight ${colours[colour]}`} style={{ "--sweep": sweep } as CSSProperties}>
      <span aria-hidden="true" />
      {children}
    </mark>
  );
}

const cycle: HighlightColour[] = ["gold", "pink", "green"];

/** Turns "plain *highlighted* plain" into text with highlighter marks, drawn one after another. */
export function Highlighted({ text }: { text: string }) {
  return text
    .split("*")
    .map((part, i) =>
      i % 2 ? <Highlight key={i} colour={cycle[((i - 1) / 2) % cycle.length]} sweep={`${0.9 + i * 0.12}s`}>{part}</Highlight> : part,
    );
}
