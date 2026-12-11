import Link from "next/link";
import type { ReactNode } from "react";

interface InlineLinkRule {
  phrase: string;
  href: string;
}

const INLINE_LINK_RULES: readonly InlineLinkRule[] = [
  { phrase: "roof removal and tear-off", href: "/services/roof-removal" },
  { phrase: "emergency roof repairs", href: "/services/emergency-repair" },
  { phrase: "emergency roofing services", href: "/services/emergency-repair" },
  { phrase: "emergency roof repair", href: "/services/emergency-repair" },
  { phrase: "complete roof replacement", href: "/services/re-roofing" },
  { phrase: "complete roof tear-off", href: "/services/roof-removal" },
  { phrase: "free roofing estimate", href: "/contact" },
  { phrase: "general roof repairs", href: "/services/roofing" },
  { phrase: "complete replacement", href: "/services/re-roofing" },
  { phrase: "fiber cement siding", href: "/services/siding" },
  { phrase: "dormer installation", href: "/services/dormers" },
  { phrase: "dormer construction", href: "/services/dormers" },
  { phrase: "gutter installation", href: "/services/gutters" },
  { phrase: "siding installation", href: "/services/siding" },
  { phrase: "exterior carpentry", href: "/services/carpentry" },
  { phrase: "emergency repairs", href: "/services/emergency-repair" },
  { phrase: "roof replacements", href: "/services/re-roofing" },
  { phrase: "roof replacement", href: "/services/re-roofing" },
  { phrase: "new gutter system", href: "/services/gutters" },
  { phrase: "roof leak repair", href: "/services/roofing" },
  { phrase: "chimney flashing", href: "/services/chimney" },
  { phrase: "emergency repair", href: "/services/emergency-repair" },
  { phrase: "chimney repairs", href: "/services/chimney" },
  { phrase: "chimney repair", href: "/services/chimney" },
  { phrase: "home additions", href: "/services/additions" },
  { phrase: "home addition", href: "/services/additions" },
  { phrase: "roof tear-off", href: "/services/roof-removal" },
  { phrase: "slate roofing", href: "/services/slate-roof" },
  { phrase: "free estimates", href: "/contact" },
  { phrase: "flat roofing", href: "/services/flat-roof" },
  { phrase: "roof removal", href: "/services/roof-removal" },
  { phrase: "roof repairs", href: "/services/roofing" },
  { phrase: "vinyl siding", href: "/services/siding" },
  { phrase: "free estimate", href: "/contact" },
  { phrase: "roof repair", href: "/services/roofing" },
  { phrase: "re-roofing", href: "/services/re-roofing" },
  { phrase: "slate roof", href: "/services/slate-roof" },
  { phrase: "flat roofs", href: "/services/flat-roof" },
  { phrase: "flat roof", href: "/services/flat-roof" },
];

const NEWARK_OVERRIDES: Readonly<Record<string, string>> = {
  "/services/re-roofing": "/re-roofing-newark-nj",
  "/services/flat-roof": "/flat-roofing-newark-nj",
  "/services/roof-removal": "/roof-removal-newark-nj",
  "/services/emergency-repair": "/emergency-roof-repair-newark-nj",
};

const RULE_HREF_MAP: Readonly<Record<string, string>> = Object.fromEntries(
  INLINE_LINK_RULES.map((r) => [r.phrase.toLowerCase(), r.href]),
);

function escapeRegExp(value: string): string {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

const MATCH_PATTERN = new RegExp(
  `\\b(${[...INLINE_LINK_RULES]
    .sort((a, b) => b.phrase.length - a.phrase.length)
    .map((r) => escapeRegExp(r.phrase))
    .join("|")})\\b`,
  "gi",
);

interface TownRichTextProps {
  text: string;
  townSlug: string;
  usedUrls: Set<string>;
  linkClassName?: string;
}

export function TownRichText({
  text,
  townSlug,
  usedUrls,
  linkClassName = "font-medium text-primary underline decoration-primary/40 underline-offset-2 transition-colors hover:decoration-primary",
}: TownRichTextProps) {
  const nodes: ReactNode[] = [];
  let lastIndex = 0;

  for (const match of text.matchAll(MATCH_PATTERN)) {
    const matchedText = match[0];
    const start = match.index ?? 0;

    let href = RULE_HREF_MAP[matchedText.toLowerCase()];
    if (!href) continue;

    if (townSlug === "newark" && NEWARK_OVERRIDES[href]) {
      href = NEWARK_OVERRIDES[href];
    }

    if (usedUrls.has(href)) {
      continue;
    }

    usedUrls.add(href);

    if (start > lastIndex) {
      nodes.push(text.slice(lastIndex, start));
    }

    nodes.push(
      <Link key={`${href}-${start}`} href={href} className={linkClassName}>
        {matchedText}
      </Link>,
    );

    lastIndex = start + matchedText.length;
  }

  if (lastIndex === 0) {
    return <>{text}</>;
  }

  if (lastIndex < text.length) {
    nodes.push(text.slice(lastIndex));
  }

  return <>{nodes}</>;
}
