# Tema Shopify de portafolio

Personalización del tema oficial [Dawn](https://github.com/Shopify/dawn) (v16.2.0) con dos funcionalidades propias: una sección editable desde el editor de temas y una barra de envío gratis que se actualiza con la Ajax API de Shopify.

Desarrollado con **Liquid, JavaScript, CSS, Shopify CLI y Git**, usando **Claude Code** como asistente en la terminal.

## 1. Sección "Banner de promoción"

![Banner de promoción](docs/banner-promocion.jpg)

Archivo: [`sections/promo-banner.liquid`](sections/promo-banner.liquid)

- El comerciante edita imagen, título, texto, botón, enlace y esquema de color desde el editor de temas, sin tocar código (definido en `{% schema %}`).
- Las imágenes usan `image_url` + `image_tag` con `widths` y `sizes`: el navegador descarga solo el tamaño que necesita.
- Reutiliza las clases de Dawn (`page-width`, `button`, `color-scheme`, `rte`) para mantener el estilo del tema con poco CSS propio.
- Diseño responsive con CSS Grid: una columna en móvil y dos en escritorio.

## 2. Barra de envío gratis (Ajax API)

![Barra de envío gratis en el carrito lateral](docs/barra-envio-gratis.jpg)

Archivos: [`snippets/free-shipping-bar.liquid`](snippets/free-shipping-bar.liquid), [`assets/free-shipping-bar.js`](assets/free-shipping-bar.js)

- Muestra "Te faltan $X para el envío gratis" o "¡Ya tienes envío gratis!" en el carrito lateral y en la página del carrito.
- **Liquid** pinta el estado inicial en el servidor (montos en centavos, filtro `money`).
- **JavaScript**: un custom element se suscribe al evento `cartUpdate` de Dawn y consulta `/cart.js` (Ajax API) para actualizar el texto y la barra sin recargar la página.
- Usa `<progress>` nativo, accesible para lectores de pantalla.
- El monto mínimo es un ajuste del tema (**Configuración del tema → Carrito → Envío gratis**); con 0 la barra se oculta.

## Correr el proyecto

```bash
npm install -g @shopify/cli@latest
shopify theme dev --store tu-tienda.myshopify.com
```

## Licencia

Basado en Dawn de Shopify. Ver [LICENSE.md](LICENSE.md).
