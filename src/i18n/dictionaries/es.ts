import type { Dictionary } from "@/i18n/dictionaries";

export const dictionary: Dictionary = {
  nav: {
    blog: "Blog",
    about: "Acerca",
  },
  sections: {
    experience: "Experiencia",
    projects: "Proyectos",
    skills: "Habilidades",
    education: "Educación",
    techStack: "Tecnologías",
    certifications: "Certificaciones",
  },
  footer: {
    contact: "Contáctame",
  },
  contact: {
    title: "Trabajemos juntos",
    nameLabel: "Nombre",
    namePlaceholder: "Tu nombre",
    emailLabel: "Correo",
    emailPlaceholder: "tu@ejemplo.com",
    subjectLabel: "Asunto",
    subjectPlaceholder: "Oferta de trabajo, proyecto, etc.",
    messageLabel: "Mensaje",
    messagePlaceholder: "Cuéntame sobre ello...",
    attachLabel: "Adjuntar archivo",
    attachHint: "PDF, DOC, DOCX, TXT, PNG, JPG, GIF, WEBP, ZIP — máx 10MB",
    attachError: "Archivo inválido. Máx 10MB. Permitidos: PDF, DOC, DOCX, TXT, PNG, JPG, GIF, WEBP, ZIP",
    attachRemove: "Quitar",
    attachDrop: "Haz clic para seleccionar un archivo",
    submit: "Enviar mensaje",
    submitting: "Enviando...",
    success: "¡Gracias! Tu mensaje ha sido enviado.",
    error: "Algo salió mal. Inténtalo de nuevo o escríbeme directamente.",
    close: "Cerrar",
  },
  blog: {
    title: "Blog",
    emptyTitle: "Aún no hay publicaciones.",
    emptyBody:
      "Estoy trabajando en artículos sobre automatización, agentes de IA y desarrollo para producción. Vuelve pronto.",
    back: "Volver al Blog",
    compare: { before: "Antes", after: "Después" },
  },
  language: {
    en: "EN",
    es: "ES",
  },
};
