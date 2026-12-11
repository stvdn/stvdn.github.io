import type { ReactNode } from "react";

interface CalloutProps {
  children: ReactNode;
}

/** A quiet aside: a left rule and muted copy, no box. */
export function Callout({ children }: CalloutProps) {
  return <aside className="blog-callout">{children}</aside>;
}
