// The Quiet Minute — privacy statement. Reachable at /#privacy and from the
// footer. Shown in the user's currently selected app language (en/nl/de/fr/es);
// the content lives in src/privacy/content.*.ts and is rendered here.
//
// The paragraph strings use a tiny markdown subset (see src/privacy/types.ts):
//   **bold**            → <strong>   (may wrap a link, e.g. a bold email link)
//   *italic*            → <em>
//   [text](url)         → <a>; opens in a new tab unless it is a mailto: link
//   \n                  → line break (bullet lines begin with "• ")
//
// NOTE for Naomi — this is an honest, GDPR-minded statement written from the
// app's actual data flows, not formal legal advice. A quick glance from a
// lawyer is wise before launch (see the flagged items in the PR description).

import { Fragment } from "react";
import type { ReactNode } from "react";
import { useT } from "./i18n/LanguageContext";
import { privacyDocs } from "./privacy/content";

// Inline markdown → React nodes. A fresh RegExp per call (not a shared global)
// keeps lastIndex correct under the recursion used for nested spans such as a
// bold link. Bold is matched before italic so "**x**" never reads as two
// italics.
function renderInline(text: string): ReactNode[] {
  const re = /\[([^\]]+)\]\(([^)]+)\)|\*\*([^*]+)\*\*|\*([^*]+)\*/g;
  const nodes: ReactNode[] = [];
  let last = 0;
  let key = 0;
  let m: RegExpExecArray | null;
  while ((m = re.exec(text)) !== null) {
    if (m.index > last) nodes.push(text.slice(last, m.index));
    if (m[1] !== undefined) {
      const url = m[2];
      const sameTab = /^mailto:/i.test(url);
      nodes.push(
        <a
          key={key++}
          href={url}
          {...(sameTab ? {} : { target: "_blank", rel: "noreferrer" })}
        >
          {m[1]}
        </a>,
      );
    } else if (m[3] !== undefined) {
      nodes.push(<strong key={key++}>{renderInline(m[3])}</strong>);
    } else if (m[4] !== undefined) {
      nodes.push(<em key={key++}>{renderInline(m[4])}</em>);
    }
    last = re.lastIndex;
  }
  if (last < text.length) nodes.push(text.slice(last));
  return nodes;
}

function Paragraph({ text }: { text: string }) {
  const lines = text.split("\n");
  return (
    <p>
      {lines.map((line, i) => (
        <Fragment key={i}>
          {i > 0 && <br />}
          {renderInline(line)}
        </Fragment>
      ))}
    </p>
  );
}

export function PrivacyStatement({ onBack }: { onBack: () => void }) {
  const { lang } = useT();
  const doc = privacyDocs[lang] ?? privacyDocs.en;

  return (
    <div className="legal" lang={lang}>
      <button className="btn-back" onClick={onBack}>
        {doc.back}
      </button>

      <h1>{doc.title}</h1>
      <p className="legal-meta">{doc.updated}</p>

      {doc.blocks.map((block, i) =>
        "h" in block ? <h2 key={i}>{block.h}</h2> : <Paragraph key={i} text={block.p} />,
      )}

      <button className="btn-back" onClick={onBack} style={{ marginTop: 32 }}>
        {doc.back}
      </button>
    </div>
  );
}
