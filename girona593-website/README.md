# GIRONA 593 - Sitio Web Oficial

> **Restaurante de cocina fusión en Cayambe, Pichincha, Ecuador**
> 🌟 4.8 ⭐ · 105 reseñas en Google Maps

Sitio web moderno, responsive y optimizado para SEO, desarrollado con HTML5, CSS3 y JavaScript vanilla. Listo para desplegar en plataformas gratuitas.

---

## 🚀 Características

| Característica | Estado |
|---|---|
| ✅ **Responsive Mobile-First** | Funciona perfecto en móvil, tablet y desktop |
| ✅ **SEO Optimizado** | Meta tags, Open Graph, Twitter Cards, JSON-LD Schema.org |
| ✅ **Accesibilidad (WCAG 2.1 AA)** | Semántica HTML5, ARIA labels, focus visible, skip links |
| ✅ **Performance** | CSS/JS minificables, lazy loading, preconnect fonts |
| ✅ **PWA Ready** | Manifest, icons, offline-capable structure |
| ✅ **Formulario WhatsApp** | Envío directo sin backend necesario |
| ✅ **Google Maps Embed** | Iframe lazy-loaded |
| ✅ **Animaciones suaves** | IntersectionObserver, prefers-reduced-motion |
| ✅ **Modo oscuro automático** | Respeta `prefers-color-scheme` |

---

## 📁 Estructura del Proyecto

```
girona593-website/
├── index.html              # Página principal
├── css/
│   └── styles.css          # Estilos completos (mobile-first)
├── js/
│   └── main.js             # Funcionalidad interactiva
├── assets/
│   └── images/
│       ├── favicon.svg     # Favicon vectorial
│       └── og-image.svg    # Imagen Open Graph (1200x630)
└── README.md               # Este archivo
```

---

## 🛠️ Personalización Rápida

### 1. Información del Negocio
Edita `index.html` y busca estas secciones:

```html
<!-- Datos básicos -->
<title>GIRONA 593 | Restaurante de Fusión en Cayambe</title>
<meta name="description" content="...">

<!-- Teléfono (3 lugares: header, hero, contacto) -->
<a href="tel:+593987455173">098 745 5173</a>

<!-- WhatsApp (3 lugares) -->
<a href="https://wa.me/593987455173...">

<!-- Dirección -->
<address>Carr. Panamericana y Norte, 171002 Cayambe</address>

<!-- Horarios -->
<p>Lunes a Domingo: <strong>12:00 PM - 10:00 PM</strong></p>

<!-- Coordenadas Google Maps (iframe src) -->
src="https://www.google.com/maps/embed?pb=!1m18...TU_PLACE_ID..."
```

### 2. JSON-LD Schema.org (SEO Local)
Actualiza el bloque `<script type="application/ld+json">` en el `<head>` con:
- `name`, `description`, `url`
- `telephone` (formato +593...)
- `address` (streetAddress, addressLocality, addressRegion, postalCode, addressCountry)
- `geo` (latitude, longitude)
- `openingHoursSpecification`
- `priceRange` ($, $$, $$$, $$$$)
- `servesCuisine`
- `aggregateRating` (ratingValue, reviewCount)

### 3. Menú (Platos y Precios)
Edita la sección `#menu` en `index.html`. Cada plato sigue esta estructura:

```html
<article class="menu__item">
  <div class="menu__item-header">
    <h3 class="menu__item-title">Nombre del Plato</h3>
    <span class="menu__item-price">$XX.XX</span>
  </div>
  <p class="menu__item-desc">Descripción atractiva. <em>Destacado</em> <strong>Importante</strong></p>
  <span class="menu__item-tags">
    <span class="tag tag--vegetarian">Vegetariano</span>
    <span class="tag tag--gluten-free">Sin gluten</span>
    <span class="tag tag--signature">Firma de la casa</span>
  </span>
</article>
```

### 4. Colores (CSS Custom Properties)
En `css/styles.css`, modifica `:root`:

```css
:root {
  --color-primary: #8B4513;      /* Color principal */
  --color-primary-dark: #6B3410; /* Hover */
  --color-accent: #DAA520;       /* Dorado/Accentos */
  --color-cream: #FFF8F0;        /* Fondo base */
  /* ... más variables */
}
```

### 5. Imágenes Reales (Reemplazar placeholders)
La galería usa placeholders CSS. Para imágenes reales:

```html
<!-- En .galeria__item -->
<figure class="galeria__item">
  <img class="galeria__image" src="assets/images/foto-real.jpg" alt="Descripción" loading="lazy" width="400" height="300">
  <figcaption class="galeria__caption">Descripción</figcaption>
</figure>
```

Y en CSS:
```css
.galeria__image { width: 100%; height: 100%; object-fit: cover; }
```

### 6. Formulario WhatsApp
El formulario abre WhatsApp con el mensaje prellenado. Para usar Formspree/Formsubmit real:

```html
<form action="https://formspree.io/f/TU_ID" method="POST">
  <input type="hidden" name="_next" value="#contacto">
  <!-- campos... -->
</form>
```

Y en JS, comenta la lógica de WhatsApp y deja el submit nativo.

---

## 🌐 Despliegue Gratuito

### Opción 1: Cloudflare Pages (Recomendado) ⭐
**Ventajas:** CDN global gratis, SSL automático, headers de seguridad, analytics gratis, 500 builds/mes.

```bash
# 1. Subir a GitHub/GitLab
git init
git add .
git commit -m "Initial commit: GIRONA 593 website"
git branch -M main
git remote add origin https://github.com/TU_USUARIO/girona593.git
git push -u origin main

# 2. En Cloudflare Dashboard:
# Pages > Create a project > Connect to Git > Seleccionar repo
# Build settings:
#   Framework preset: None
#   Build command: (vacío)
#   Build output directory: / (raíz)
#   Root directory: /
# Deploy!
```

**Dominio personalizado gratis:** `girona593.pages.dev` → agregar `girona593.com` en Custom Domains.

---

### Opción 2: Vercel
**Ventajas:** Deploy automático en push, edge functions, analytics.

```bash
# Opción A: Vercel CLI
npm i -g vercel
vercel --prod

# Opción B: GitHub Integration
# 1. Push a GitHub
# 2. vercel.com > New Project > Import Git Repository
# 3. Framework: Other
# 4. Output Directory: . (punto)
# 5. Deploy
```

---

### Opción 3: Netlify
**Ventajas:** Formularios gratis (Netlify Forms), edge handlers, split testing.

```bash
# Opción A: Drag & Drop
# 1. netlify.com > Sites > Add new site > Deploy manually
# 2. Arrastrar carpeta completa girona593-website

# Opción B: Git Integration
# 1. Conectar repo GitHub/GitLab
# 2. Build command: (vacío)
# 3. Publish directory: . (punto)
# 4. Deploy

# Para formularios Netlify:
<form name="contact" netlify data-netlify-honeypot="bot-field">
  <input type="hidden" name="bot-field" />
  <!-- campos... -->
</form>
```

---

### Opción 4: GitHub Pages
**Ventajas:** Gratis para repos públicos, dominio personalizado.

```bash
# 1. Settings > Pages > Source: Deploy from a branch
# 2. Branch: main / root
# 3. Save → URL: https://TU_USUARIO.github.io/girona593/

# Para dominio personalizado (CNAME):
# 1. Crear archivo CNAME en raíz con: girona593.com
# 2. En DNS: CNAME www → TU_USUARIO.github.io
# 3. En DNS: A @ → 185.199.108.153 + 185.199.109.153 + 185.199.110.153 + 185.199.111.153
# 4. En GitHub Pages: Enforce HTTPS
```

---

## ✅ Checklist Pre-Despliegue

- [ ] Actualizar teléfono, dirección, horarios en `index.html`
- [ ] Actualizar coordenadas Google Maps (iframe `src`)
- [ ] Actualizar JSON-LD Schema con datos reales
- [ ] Revisar menú: platos, precios, descripciones
- [ ] Reemplazar placeholders de galería por fotos reales (WebP/AVIF)
- [ ] Generar `og-image.png` real (1200x630) desde el SVG
- [ ] Crear `favicon.ico` y `apple-touch-icon.png` desde el SVG
- [ ] Probar formulario WhatsApp en móvil
- [ ] Verificar enlaces rotos: `npx linkinator http://localhost:3000`
- [ ] Test Lighthouse: Performance > 90, Accessibility > 95, SEO > 95
- [ ] Validar HTML: `npx html-validate index.html`
- [ ] Comprobar `robots.txt` y `sitemap.xml` (opcional)

---

## 📊 Analytics y Seguimiento (Gratis)

### Cloudflare Web Analytics
```html
<!-- En <head> antes de </head> -->
<script defer src='https://static.cloudflareinsights.com/beacon.min.js' data-cf-beacon='{"token": "TU_TOKEN"}'></script>
```

### Google Analytics 4 (gtag)
```html
<!-- En <head> -->
<script async src="https://www.googletagmanager.com/gtag/js?id=G-XXXXXXXXXX"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'G-XXXXXXXXXX');
</script>
```

### Umami (Self-hosted / Cloud)
```html
<script defer src="https://TU_UMAMI_DOMAIN/script.js" data-website-id="TU_ID"></script>
```

---

## 🔧 Optimizaciones Adicionales

### Minificación (Build local)
```bash
# CSS
npx csso css/styles.css --output css/styles.min.css

# JS
npx terser js/main.js --compress --mangle --output js/main.min.js

# HTML (referenciar .min.css y .min.js)
npx html-minifier-terser index.html --collapse-whitespace --remove-comments --minify-css --minify-js --output index.min.html
```

### Compresión Brotli/Gzip
En Cloudflare/Netlify/Vercel: **Automático**.
En servidor propio: configurar nginx/Apache.

### Headers de Seguridad (Cloudflare Pages / _headers)
```
/*
  X-Frame-Options: DENY
  X-Content-Type-Options: nosniff
  Referrer-Policy: strict-origin-when-cross-origin
  Permissions-Policy: camera=(), microphone=(), geolocation=()
  Content-Security-Policy: default-src 'self'; script-src 'self' 'unsafe-inline' https://www.googletagmanager.com https://www.google.com; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src 'self' https://fonts.gstatic.com; img-src 'self' data: https:; frame-src https://www.google.com; connect-src 'self' https://wa.me https://www.google-analytics.com
```

---

## 📱 Testing en Dispositivos

```bash
# Servidor local para testing
npx serve . -p 3000
# O Python
python -m http.server 3000

# Abrir en móvil: http://TU_IP_LOCAL:3000
# Chrome DevTools > Device Toolbar > Test responsive
# Lighthouse en DevTools > Audits
```

---

## 📞 Soporte y Contacto

**Desarrollado para:** Negocios locales de Cayambe, Ecuador
**Tecnologías:** HTML5, CSS3 (Custom Properties, Grid, Flexbox), ES6+ Vanilla JS
**Navegadores:** Chrome 90+, Firefox 88+, Safari 14+, Edge 90+

---

## 📄 Licencia

Este proyecto es código abierto para uso comercial por el propietario de GIRONA 593.
No se permite reventa del código como plantilla genérica sin autorización.

---

> **¿Necesitas ayuda para desplegar o personalizar?**
> Revisa la guía de cada plataforma o abre un issue en el repositorio.