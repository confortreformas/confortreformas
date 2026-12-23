# Confort Reformas

Web de Confort Reformas, las reformas de Leonard Stroie en Castellón. Es una web
estática hecha con [Astro](https://astro.build) y publicada en GitHub Pages. No usa
cookies ni carga nada de otros dominios.

```bash
npm ci
npm run dev        # http://localhost:4321
npm run test:all   # tipos, tests y construcción (la primera vez: npx playwright install chromium)
```

Al llegar un cambio a `main`, GitHub Actions lo prueba y lo publica.

## Cambios habituales

| Qué | Dónde |
| --- | --- |
| Teléfono, correo, NIF y domicilio | `src/config/business.ts` |
| Servicios | `src/config/services.ts` |
| Fotos de la galería | `src/assets/galeria/`, con su descripción en `src/config/gallery.ts` |
| Fotos de la portada | `src/assets/portada/` (mismos nombres de fichero) |
| Colores | `:root` en `src/styles/global.css` |
| Otros textos | el componente de cada sección, en `src/components/` |

Las fotos se pueden subir tal cual salen del móvil: la construcción las reduce y las
convierte a AVIF y WebP. Cuando la galería tenga trabajos de Leonard, pon `isSample` en
`false` en `src/config/gallery.ts` y desaparecerá el aviso de imágenes de ejemplo.

Las fotos de ejemplo son gratuitas para uso comercial: el salón es de
[Unsplash](https://unsplash.com/license) (`photo-1554995207-c18c203602cb`) y las demás, de
[Pexels](https://www.pexels.com/license/) (35868666, 18861859, 8146322, 7018243, 7166567,
29181494 y 6474192).

## Formulario

Las solicitudes llegan al correo de `src/config/business.ts` a través de
[FormSubmit](https://formsubmit.co). **Hay que activarlo una vez:** el primer envío hace
que FormSubmit mande un correo de confirmación a esa dirección, y hasta que se pulse su
enlace no llega ninguna solicitud. Si se cambia el correo, hay que repetirlo. Cuando un
envío falla, la web ofrece mandar lo escrito por WhatsApp.

## Dominio propio

Se configura en GitHub, en Settings › Pages › Custom domain. La web toma la dirección
nueva la siguiente vez que se publica.
