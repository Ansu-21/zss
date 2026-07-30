import Link from "next/link";
import React from "react";

// Renders the two inline marks used in blog content:
//   [text](href)  → link (Next Link for internal hrefs)
//   **text**      → bold
export function Inline({ text }: { text: string }) {
  const parts: React.ReactNode[] = [];
  const re = /\[([^\]]+)\]\(([^)]+)\)|\*\*([^*]+)\*\*/g;
  let last = 0;
  let m: RegExpExecArray | null;
  let k = 0;
  while ((m = re.exec(text))) {
    if (m.index > last) parts.push(text.slice(last, m.index));
    if (m[1] !== undefined) {
      const href = m[2];
      parts.push(
        href.startsWith("/") || href.startsWith("#") ? (
          <Link key={k++} href={href} className="font-medium underline decoration-[var(--color-sky)] decoration-[1.5px] underline-offset-[3px]" style={{ color: "var(--color-sky)" }}>
            {m[1]}
          </Link>
        ) : (
          <a key={k++} href={href} className="font-medium underline decoration-[var(--color-sky)] decoration-[1.5px] underline-offset-[3px]" style={{ color: "var(--color-sky)" }} rel="noopener noreferrer">
            {m[1]}
          </a>
        )
      );
    } else {
      parts.push(<strong key={k++} className="font-semibold text-app">{m[3]}</strong>);
    }
    last = re.lastIndex;
  }
  if (last < text.length) parts.push(text.slice(last));
  return <>{parts}</>;
}
