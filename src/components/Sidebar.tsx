import { Send } from "lucide-react";
import type { PortfolioData } from "@/data/portfolio";
import { ContactLink } from "./ContactLink";
import { ContactButton, type ContactButtonProps } from "./ContactButton";

interface SidebarProps {
  portfolio: PortfolioData;
  contact: Omit<ContactButtonProps, "className">;
}

export function Sidebar({ portfolio, contact }: SidebarProps) {
  return (
    <aside className="portfolio-aside">
      <p className="portfolio-bio">
        {portfolio.bio}
      </p>
      <div className="contact-list">
        <ContactButton {...contact} className="contact-row contact-row-action">
          <span className="contact-row-meta" aria-hidden="true">
            <Send size={15} strokeWidth={1.7} />
          </span>
        </ContactButton>
        {portfolio.contactLinks.map((link) => (
          <ContactLink key={link.label} label={link.label} href={link.href} handle={link.handle} />
        ))}
      </div>
    </aside>
  );
}
