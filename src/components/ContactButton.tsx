"use client";

import { useState } from "react";
import { ContactModal } from "./ContactModal";
import type { ContactModalStrings } from "@/i18n/dictionaries";

export interface ContactButtonProps {
  label: string;
  mailtoHref: string;
  contactApiUrl?: string;
  strings: ContactModalStrings;
  className: string;
  /** Extra content rendered after the label, such as an icon. */
  children?: React.ReactNode;
}

/** Opens the contact form when the API is configured; otherwise falls back to a mailto link. */
export function ContactButton({ label, mailtoHref, contactApiUrl, strings, className, children }: ContactButtonProps) {
  const [isOpen, setIsOpen] = useState(false);

  if (!contactApiUrl) {
    return (
      <a href={mailtoHref} className={className}>
        {label}
        {children}
      </a>
    );
  }

  return (
    <>
      <button type="button" onClick={() => setIsOpen(true)} className={className}>
        {label}
        {children}
      </button>
      <ContactModal open={isOpen} onClose={() => setIsOpen(false)} apiUrl={contactApiUrl} strings={strings} />
    </>
  );
}
