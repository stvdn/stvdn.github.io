interface CodeBlockProps {
  code: string;
  lang?: string;
}

/** A plain, monochrome code block with an optional language label. */
export function CodeBlock({ code, lang }: CodeBlockProps) {
  return (
    <div className="blog-code">
      {lang ? <span className="blog-code-lang">{lang}</span> : null}
      <pre tabIndex={0}>
        <code className={lang ? `language-${lang}` : undefined}>{code}</code>
      </pre>
    </div>
  );
}
