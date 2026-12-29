---
title: "Anidara"
summary: "Plataforma WaaS llave en mano para alojamientos y prestadores turísticos en Argentina: reservas directas, iCal, Mercado Pago y dominios .com.ar con TLS automático."
date: "2026-12-02"
draft: false
tags:
  - Next.js
  - TypeScript
  - PostgreSQL
  - Prisma
  - Docker
  - Caddy
demoUrl: https://anidara.com.ar
---

**Anidara** ([anidara.com.ar](https://anidara.com.ar) · [app.anidara.com.ar](https://app.anidara.com.ar)) es una solución Web-as-a-Service (WaaS) llave en mano en 48–72 hs hábiles para cabañas, complejos turísticos, hoteles boutique y alquileres temporarios en Argentina.

### Problema que resuelve
Reduce la dependencia de OTAs (Booking, Airbnb) y sus comisiones del 15%–20%, así como la fuga de clientes en portales de terceros. Entrega un sitio propio con dominio `.com.ar` y SSL automático, motor de tarifas por temporada/fin de semana/estadía larga, sincronización de calendarios iCal para evitar overbooking, consultas directas por WhatsApp con fallback a email, cobro de señas directo al Mercado Pago del dueño con voucher PDF de pre check-in, exportación estática standalone/ZIP y directorio regional (`/explorar`).

### Arquitectura y Stack
- **Plataforma principal (`app.anidara.com.ar`):** Next.js 16 (App Router, Turbopack, Cache Components), TypeScript, Tailwind CSS v4, shadcn/ui, Clerk (auth RBAC operador/admin), Prisma 7 + PostgreSQL 15, Resend y Mercado Pago (Checkout Pro / credenciales directas cifradas con AES-256-GCM / Connect).
- **Infraestructura:** VPS Ubuntu con Docker Compose + Caddy para HTTPS y On-Demand TLS automático sobre dominios `.com.ar` de clientes.
- **Ecosistema:** Landing comercial (`anidara.com.ar`) con Vite + TanStack Start/Router en Netlify; portal complementario `alquiler-temporal` en Cloudflare Workers + SQLite; y tooling de prospección/CRM en Node.js + TypeScript + Google Places API (New) + Playwright + exportador Bundle `.ZIP`.

### Estado actual
Plataforma productiva en vivo con caso real activo ([bahiapatagonia.com.ar](https://bahiapatagonia.com.ar) en Villa Pehuenia) y validación comercial directa en marcha.
