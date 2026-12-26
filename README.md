# Página web: responsable de obra

Sitio estático hecho con [Astro](https://astro.build), pensado para publicarse gratis en Cloudflare.

## Cómo correrlo en tu compu

```bash
npm install
npm run dev      # abre http://localhost:4321
npm run build    # genera la carpeta dist/
```

## Dónde se edita el contenido

| Qué | Archivo |
|---|---|
| Nombre, cédula, WhatsApp, correo, zonas, servicios, etapas, trayectoria, testimonios | `src/data/negocio.ts` |
| Obras (fotos y datos) | `src/data/obras.ts` |
| Colores, tipografía y estilos generales | `src/styles/global.css` |
| Secciones de la página | `src/components/` |

Lo marcado como `[PENDIENTE]` no se muestra en la página; aparece solo en cuanto se llena.
Mientras `whatsapp` sea el número de relleno, los botones llevan a la sección de contacto.
El formulario solo se muestra si existe la variable `PUBLIC_WEB3FORMS_KEY` al construir la página.

### Agregar una obra con fotos

1. Guarda la foto en `src/assets/obras/` (por ejemplo `casa-las-quintas.jpg`).
2. En `src/data/obras.ts`, impórtala arriba: `import casaQuintas from '../assets/obras/casa-las-quintas.jpg';`
3. En la entrada de esa obra agrega `foto: casaQuintas`. Astro la optimiza solo.

Mientras una obra no tenga `foto`, se muestra su `maqueta` (en `src/assets/maquetas/`), una imagen ilustrativa.

## Plugins y herramientas incluidas

- **@astrojs/sitemap:** genera `sitemap-index.xml` para Google.
- **astro:assets:** optimiza imágenes (tamaños y formato).
- **Datos estructurados (JSON-LD):** en `src/layouts/Base.astro`, describen el negocio para Google.
- **robots.txt:** se genera solo con la ruta del sitemap.
- **Web3Forms:** formulario de contacto sin servidor.
- **WhatsApp:** botón fijo y botones con mensaje precargado (enlaces `wa.me`).

## Variables de entorno

Copia `.env.example` a `.env` para pruebas locales. En Cloudflare van en *Settings > Build > Variables and secrets*.

- `SITE_URL`: la dirección final (por ejemplo, con tu dominio).
- `PUBLIC_WEB3FORMS_KEY`: la llave que te da web3forms.com al registrar el correo donde quieres recibir los mensajes.

## Publicar en Cloudflare

El proyecto se publica como Worker con archivos estáticos (configurado en `wrangler.jsonc`).

1. En Cloudflare: *Workers & Pages > Create* y conecta este repositorio de GitHub.
2. Build command: `npm run build`. Deploy command: `npx wrangler deploy`.
3. El campo `name` de `wrangler.jsonc` debe coincidir con el nombre del proyecto en Cloudflare.
4. Las variables (`PUBLIC_WEB3FORMS_KEY`, `SITE_URL`) van en *Settings > Build > Variables and secrets*, porque se usan al compilar.
5. Cada vez que se suba un cambio a `main`, la página se vuelve a publicar sola.
