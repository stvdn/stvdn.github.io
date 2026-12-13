import type { Dictionary } from "@/i18n/dictionaries";

export const dictionary: Dictionary = {
  nav: {
    blog: "Blog",
    about: "About",
  },
  sections: {
    experience: "Experience",
    projects: "Projects",
    skills: "Skills",
    education: "Education",
    techStack: "Tech stack",
    certifications: "Certifications",
  },
  footer: {
    contact: "Contact me",
  },
  contact: {
    title: "Let's work together",
    nameLabel: "Name",
    namePlaceholder: "Your name",
    emailLabel: "Email",
    emailPlaceholder: "you@example.com",
    subjectLabel: "Subject",
    subjectPlaceholder: "Job offer, project, etc.",
    messageLabel: "Message",
    messagePlaceholder: "Tell me about it...",
    attachLabel: "Attach file",
    attachHint: "PDF, DOC, DOCX, TXT, PNG, JPG, GIF, WEBP, ZIP — max 10MB",
    attachError: "Invalid file. Max 10MB. Allowed: PDF, DOC, DOCX, TXT, PNG, JPG, GIF, WEBP, ZIP",
    attachRemove: "Remove",
    attachDrop: "Click to select a file",
    submit: "Send message",
    submitting: "Sending...",
    success: "Thanks! Your message has been sent.",
    error: "Something went wrong. Please try again or email me directly.",
    close: "Close",
  },
  blog: {
    title: "Blog",
    emptyTitle: "No posts yet.",
    emptyBody:
      "I'm working on some pieces about automation, AI agents, and building for production. Check back soon.",
    back: "Back to Blog",
    compare: { before: "Before", after: "After" },
  },
  language: {
    en: "EN",
    es: "ES",
  },
};
