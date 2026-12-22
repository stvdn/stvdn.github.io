import { isValidElement, type ComponentPropsWithoutRef, type ReactNode } from "react";
import { MDXRemote } from "next-mdx-remote/rsc";
import { CodeBlock } from "./CodeBlock";
import { Callout } from "./Callout";
import { Compare, type CompareLabels } from "./Compare";

interface CodeElementProps {
  className?: string;
  children?: ReactNode;
}

/** Fenced code blocks arrive as <pre><code class="language-x">; render them as a CodeBlock. */
function Pre({ children, ...props }: ComponentPropsWithoutRef<"pre">) {
  if (isValidElement<CodeElementProps>(children)) {
    const { className, children: code } = children.props;
    if (typeof code === "string") {
      const lang = className?.match(/language-(\S+)/)?.[1];
      return <CodeBlock code={code.replace(/\n$/, "")} lang={lang} />;
    }
  }
  return (
    <pre tabIndex={0} {...props}>
      {children}
    </pre>
  );
}

interface MdxContentProps {
  source: string;
  compareLabels: CompareLabels;
}

export function MdxContent({ source, compareLabels }: MdxContentProps) {
  const components = {
    pre: Pre,
    Callout,
    Compare: (props: Omit<ComponentPropsWithoutRef<typeof Compare>, "labels">) => (
      <Compare {...props} labels={compareLabels} />
    ),
  };

  return (
    <MDXRemote
      source={source}
      components={components}
      // Posts live in this repo, so JS expressions (e.g. multi-line <Compare> props) are allowed;
      // blockDangerousJS is a best-effort denylist, not a sandbox: review outside posts as code.
      options={{ blockJS: false, blockDangerousJS: true }}
    />
  );
}
