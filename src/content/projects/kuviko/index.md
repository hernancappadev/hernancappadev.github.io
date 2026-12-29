---
title: "Kuviko"
summary: "Plataforma SaaS multi-tenant en Cloudflare Edge que convierte a negocios locales y profesionales en reservables online en 24–48 hs."
date: "2026-12-01"
draft: false
tags:
  - TypeScript
  - Cloudflare Workers
  - Hono
  - Drizzle ORM
  - Astro
  - Multi-tenant
demoUrl: https://kuviko.com
---

**Kuviko** ([kuviko.com](https://kuviko.com)) es una plataforma SaaS multi-tenant que permite a comercios locales, oficios y profesionales independientes en Argentina recibir reservas y presupuestos online 24/7 sin comisiones por turno.

### Problema que resuelve
Evita la pérdida de clientes y de tiempo derivada de coordinar turnos y presupuestos manualmente por WhatsApp, entregando una web mobile-first propia (`tunegocio.kuviko.com`) con turnero en 2 pasos, alertas inmediatas por email con link directo al WhatsApp del cliente, integración con Google/Apple Calendar y SEO/datos estructurados para aparecer en Google, ChatGPT y Gemini.

### Arquitectura y Stack
- **Edge & Multi-tenancy:** Cloudflare Workers con enrutamiento wildcard (`*.kuviko.com`), Cloudflare Pages, D1 (SQLite) y R2.
- **Backend & API:** TypeScript, Hono y Drizzle ORM.
- **Frontend:** Storefront público en Astro + React + Tailwind CSS v4, Panel Builder/Backoffice en React + Vite, y landing comercial con TanStack Router.
- **Integraciones & Growth:** Mercado Pago, Resend para emails transaccionales y suite propia de prospección/CRM B2B con Node.js + Playwright + generación de demos en un clic.

### Estado actual
MVP 100% desplegado en producción con primer caso real activo (`licgabrielafernandez.kuviko.com`) y en validación comercial de los primeros 20 Cupos Fundadores.
