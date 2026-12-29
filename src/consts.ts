import type { Site, Page, Links, Socials } from "@types"

// Global
export const CALENDLY_URL = "https://calendly.com/hernan-cappa-dev/projects"

export const SITE: Site = {
  TITLE: "Hernán Cappa",
  DESCRIPTION:
    "Senior Backend Developer con más de 15 años de experiencia en sistemas distribuidos, microservicios y arquitecturas orientadas a eventos para fintech, e-commerce y travel.",
  AUTHOR: "Hernán Cappa",
}

// Work Page
export const WORK: Page = {
  TITLE: "Experiencia",
  DESCRIPTION: "Trayectoria profesional y plataformas de alto tráfico.",
}

// Blog Page
export const BLOG: Page = {
  TITLE: "Blog",
  DESCRIPTION: "Artículos sobre arquitectura backend y sistemas distribuidos.",
}

// Projects Page
export const PROJECTS: Page = {
  TITLE: "Proyectos",
  DESCRIPTION: "Repositorios públicos y proyectos técnicos destacados.",
}

// Search Page
export const SEARCH: Page = {
  TITLE: "Buscar",
  DESCRIPTION: "Buscar proyectos por palabra clave o tecnología.",
}

// Links (Blog oculto temporalmente hasta publicar artículos propios)
export const LINKS: Links = [
  {
    TEXT: "Inicio",
    HREF: "/",
  },
  {
    TEXT: "Experiencia",
    HREF: "/work",
  },
  {
    TEXT: "Proyectos",
    HREF: "/projects",
  },
]

// Socials
export const SOCIALS: Socials = [
  {
    NAME: "GitHub",
    ICON: "github",
    TEXT: "hernancappadev",
    HREF: "https://github.com/hernancappadev",
  },
  {
    NAME: "LinkedIn",
    ICON: "linkedin",
    TEXT: "hernancappa",
    HREF: "https://linkedin.com/in/hernancappa/",
  },
  {
    NAME: "Email",
    ICON: "email",
    TEXT: "hernan.cappa.dev@gmail.com",
    HREF: "mailto:hernan.cappa.dev@gmail.com",
  },
  {
    NAME: "Calendly",
    ICON: "calendly",
    TEXT: "Agendar llamada (30 min)",
    HREF: CALENDLY_URL,
  },
]
