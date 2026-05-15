# Auretto - Shopify Theme

Tema custom de Shopify replicando el diseno actual de aurettodolce.com (Lovable).

## Como instalar

1. Comprimir esta carpeta entera en .zip (asegurate de que los archivos del tema estan en la raiz del .zip, no dentro de una carpeta).
   ```bash
   cd "/Users/arian/Desktop/DIOS/paginas web/AURETTO/shopify-theme"
   zip -r ../auretto-theme.zip . -x "*.DS_Store" -x "__MACOSX*"
   ```
2. En el admin de Shopify: **Online Store -> Themes -> Add theme -> Upload zip file**.
3. Subir `auretto-theme.zip`.
4. Una vez subido, hacer click en **Customize** para editar settings desde el theme editor.
5. Cuando este listo, hacer click en **Publish** para activarlo.

## Estructura

```
layout/theme.liquid          <- HTML shell, head + body
templates/                   <- una entrada por tipo de pagina
sections/                    <- componentes reutilizables y editables
snippets/                    <- partials sin schema editable
assets/theme.css             <- estilos
assets/theme.js              <- JS minimo
config/settings_schema.json  <- definicion del theme editor
config/settings_data.json    <- valores actuales
locales/es.default.json      <- textos en espanol
locales/en.json              <- textos en ingles (fallback)
```

## Customizacion

Todo lo que esta en `sections/` tiene un schema con settings editables desde **Customize**. Para cambiar:

- Colores -> Customize -> Theme settings -> Colores.
- Tipografias -> Customize -> Theme settings -> Tipografias.
- Hero text -> Customize -> Home page -> Hero.
- Productos destacados -> Customize -> Home page -> Coleccion destacada (cambiar la coleccion).
- Anuncio bar -> Customize -> Theme sections -> Announcement bar.

## Lo que NO esta incluido (configurar en Shopify admin)

- **Productos**: cargar en Products. Para Auretto ver `../content-map.md`.
- **Colecciones**: cargar en Products -> Collections.
- **Paginas**: cargar en Online Store -> Pages (Sobre Auretto, FAQ, Contacto).
- **Menus**: configurar en Online Store -> Navigation -> Main menu y Footer menus.
- **Blog Recetas**: crear en Online Store -> Blog posts (titulo del blog: Recetas, handle: recetas).
- **Politicas**: configurar en Settings -> Policies (privacidad, terminos).

## Verificacion post-deploy

1. Abrir la home y verificar que el hero se renderiza con el texto correcto.
2. Click en un producto -> debe abrir /products/X.
3. Agregar al carrito desde una product-card -> el contador del header debe subir.
4. Ir al carrito -> click en "Comprar ahora" -> debe abrir el checkout nativo de Shopify.
5. Verificar mobile en una resolucion 375x812 (iPhone SE / 12 / 13).
6. Abrir Lighthouse y verificar performance > 80, accesibilidad > 90.

## Logos y fuentes custom (opcional)

- Subir el logo en formato PNG o SVG via Customize -> Header -> Logo.
- Si quieres usar fuentes que no estan en Google Fonts, subirlas a `assets/` y referenciarlas en `theme.liquid` con `@font-face`.

## Notas tecnicas

- Las fuentes estan cargadas via Google Fonts en `theme.liquid` (Cormorant Garamond + Pinyon Script + Inter). Si Shopify rechaza esto, mover a la carga via `font_picker` (ya configurado en `settings_schema.json`).
- El theme usa **Online Store 2.0** (templates JSON con secciones). Funciona en cualquier plan de Shopify.
- No depende de apps de terceros para funcionar.
