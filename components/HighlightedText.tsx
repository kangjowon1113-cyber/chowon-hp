import type { ReactNode } from "react";
import { profileHighlight } from "@/components/profileContent";

const MARK_PATTERN = /\[\[(.+?)\]\]/g;

/** Renders [[phrase]] segments with a hand-drawn highlighter look. */
export function HighlightedText({ text }: { text: string }) {
  const parts: ReactNode[] = [];
  let last = 0;
  for (const match of text.matchAll(MARK_PATTERN)) {
    const [whole, phrase] = match;
    const index = match.index ?? 0;
    if (index > last) parts.push(text.slice(last, index));
    parts.push(
      <mark
        key={index}
        className="text-inherit"
        style={{
          backgroundColor: "transparent",
          backgroundImage: `linear-gradient(100deg, transparent 0.3em, ${profileHighlight.color} 0.45em, ${profileHighlight.color} 94%, transparent 100%)`,
          backgroundSize: "100% 62%",
          backgroundPosition: "0 90%",
          backgroundRepeat: "no-repeat",
          padding: "0 0.15em",
          margin: "0 -0.05em",
          borderRadius: "0.2em 0.5em 0.25em 0.6em",
          boxDecorationBreak: "clone",
          WebkitBoxDecorationBreak: "clone",
        }}
      >
        {phrase}
      </mark>,
    );
    last = index + whole.length;
  }
  if (last < text.length) parts.push(text.slice(last));
  return <>{parts}</>;
}
