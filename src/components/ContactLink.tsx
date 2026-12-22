import { ArrowUpRight } from "lucide-react";

interface ContactLinkProps {
  label: string;
  href: string;
  handle?: string;
}

/** One row of the sidebar contact list: the whole row is the link. */
export function ContactLink({ label, href, handle }: ContactLinkProps) {
  const isExternal = href.startsWith("http");

  return (
    <a
      href={href}
      target={isExternal ? "_blank" : undefined}
      rel={isExternal ? "noopener noreferrer" : undefined}
      className="contact-row"
    >
      <span>{label}</span>{" "}
      <span className="contact-row-meta">
        {handle}
        <ArrowUpRight size={15} strokeWidth={1.7} aria-hidden="true" />
      </span>
    </a>
  );
}
