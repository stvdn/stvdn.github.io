"use client";

import { MouseFollower } from "./MouseFollower";
import { ContactButton } from "./ContactButton";
import type { ContactModalStrings } from "@/i18n/dictionaries";

interface FooterProps {
  label: string;
  mailtoHref: string;
  contactApiUrl?: string;
  strings: ContactModalStrings;
}

export function Footer({ label, mailtoHref, contactApiUrl, strings }: FooterProps) {
  return (
    <MouseFollower>
      <footer className="site-footer">
        <ContactButton
          label={label}
          mailtoHref={mailtoHref}
          contactApiUrl={contactApiUrl}
          strings={strings}
          className="footer-contact-link"
        />
      </footer>
    </MouseFollower>
  );
}
