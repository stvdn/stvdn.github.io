import { CodeBlock } from "./CodeBlock";

export interface CompareLabels {
  before: string;
  after: string;
}

interface CompareProps {
  before: string;
  after: string;
  lang?: string;
  note?: string;
  labels: CompareLabels;
}

/** Two code samples side by side on desktop, stacked on mobile. */
export function Compare({ before, after, lang, note, labels }: CompareProps) {
  return (
    <figure className="blog-compare">
      <div className="blog-compare-grid">
        <div className="blog-compare-side">
          <p className="blog-compare-label">{labels.before}</p>
          <CodeBlock code={before.trim()} lang={lang} />
        </div>
        <div className="blog-compare-side">
          <p className="blog-compare-label">{labels.after}</p>
          <CodeBlock code={after.trim()} lang={lang} />
        </div>
      </div>
      {note ? <figcaption className="blog-compare-note">{note}</figcaption> : null}
    </figure>
  );
}
