# Contexto del proyecto

Página web del Ing. Francisco Meza Armenta (ingeniero civil, Culiacán, Sinaloa).

## Objetivo y enfoque
- Servicio principal: **consultoría y asesoría en construcción**, con más de 25 años de experiencia.
- Servicios secundarios: planeación y ruta crítica, control de costo/tiempo/calidad, dirección y supervisión de obra, contacto con mano de obra, responsiva y trámites.
- Cobertura: toda la República Mexicana, desde Culiacán.
- Público: constructoras, desarrolladores, contratistas y particulares.
- Contacto principal: WhatsApp (enlaces `wa.me`) y formulario Web3Forms.
- Todo el contenido en español de México.

## Stack
- Astro (sitio estático), sin framework de UI. Estilos en `src/styles/global.css` y `<style>` por componente.
- Contenido editable en `src/data/negocio.ts` y `src/data/obras.ts`.
- Publicación: Cloudflare Workers con assets estáticos (`wrangler.jsonc`). Cada push a `main` se publica solo.
- Variables de build: `SITE_URL`, `PUBLIC_WEB3FORMS_KEY`.

## Pendientes
- Cédula profesional y registro como responsable de obra.
- WhatsApp y teléfono de trabajo.
- Domicilio de trabajo para el aviso de privacidad (`domicilioAviso`) y revisión de su texto.
- Ciudad y año del hospital ISSSTE, el centro de distribución y el rastro.
- Fotos de obras (van en `src/assets/obras/` e importadas en `obras.ts`).
- Testimonios (con permiso), dominio propio, Perfil de Empresa en Google.

## Reglas
- No mostrar domicilio particular.
- No inventar datos del ingeniero: lo que no se sepa se marca `[PENDIENTE]`.
- Verificar con `npm run build` antes de subir cambios.
